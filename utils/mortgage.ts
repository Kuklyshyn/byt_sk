// Pure mortgage maths (annuity loan). No Nuxt/Vue dependencies so it can be unit tested.

export interface MortgageInput {
  /** Property price in EUR */
  price: number;
  /** Own funds in EUR */
  downPayment: number;
  /** Nominal annual interest rate in percent, e.g. 3.9 */
  annualRate: number;
  /** Loan term in years */
  years: number;
  /** Optional extra amount paid every month on top of the instalment (EUR) */
  extraMonthly?: number;
  /** Optional recurring monthly costs tied to the loan (insurance, account fee) in EUR */
  monthlyFees?: number;
  /** Optional one-off fee for processing the loan, in EUR */
  upfrontFee?: number;
}

export interface ScheduleRow {
  month: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
}

export interface YearRow {
  year: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
}

export interface MortgageResult {
  loan: number;
  /** Loan to value in percent */
  ltv: number;
  /** Regular monthly instalment (without extra payment and fees) */
  monthlyPayment: number;
  /** Instalment + extra payment + monthly fees */
  monthlyTotal: number;
  /** Real number of months until the loan is repaid (shorter with extra payments) */
  months: number;
  totalInterest: number;
  /** Everything paid to the bank: principal + interest (+ fees) */
  totalPaid: number;
  /** Interest saved thanks to the extra payments */
  interestSaved: number;
  monthsSaved: number;
  schedule: ScheduleRow[];
  yearly: YearRow[];
}

const round2 = (value: number) => Math.round(value * 100) / 100;

const finiteOr = (value: unknown, fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? value : fallback;

/** Regular monthly instalment of an annuity loan. */
export function monthlyPayment(
  principal: number,
  annualRatePercent: number,
  years: number
): number {
  const n = Math.round(years * 12);
  if (principal <= 0 || n <= 0) return 0;

  const r = annualRatePercent / 100 / 12;
  if (r === 0) return principal / n;

  const factor = Math.pow(1 + r, n);
  return (principal * r * factor) / (factor - 1);
}

/** Month-by-month schedule. Extra payments shorten the term. */
export function buildSchedule(
  principal: number,
  annualRatePercent: number,
  years: number,
  extraMonthly = 0
): ScheduleRow[] {
  const n = Math.round(years * 12);
  if (principal <= 0 || n <= 0) return [];

  const r = annualRatePercent / 100 / 12;
  const regular = monthlyPayment(principal, annualRatePercent, years);
  const rows: ScheduleRow[] = [];
  let balance = principal;

  for (let month = 1; month <= n && balance > 0.005; month++) {
    const interest = balance * r;
    let principalPart = regular - interest + Math.max(extraMonthly, 0);
    if (principalPart > balance) principalPart = balance;
    balance -= principalPart;

    rows.push({
      month,
      payment: interest + principalPart,
      interest,
      principal: principalPart,
      balance: balance < 0.005 ? 0 : balance,
    });
  }

  return rows;
}

/** Sums the monthly schedule into calendar years of the loan (year 1 = months 1-12). */
export function groupByYear(schedule: ScheduleRow[]): YearRow[] {
  const years: YearRow[] = [];

  for (const row of schedule) {
    const index = Math.ceil(row.month / 12);
    let year = years[index - 1];
    if (!year) {
      year = { year: index, payment: 0, interest: 0, principal: 0, balance: 0 };
      years[index - 1] = year;
    }
    year.payment += row.payment;
    year.interest += row.interest;
    year.principal += row.principal;
    year.balance = row.balance;
  }

  return years;
}

export function calculateMortgage(input: MortgageInput): MortgageResult {
  const price = Math.max(finiteOr(input.price, 0), 0);
  const downPayment = Math.min(Math.max(finiteOr(input.downPayment, 0), 0), price);
  const annualRate = Math.max(finiteOr(input.annualRate, 0), 0);
  const years = Math.max(finiteOr(input.years, 0), 0);
  const extraMonthly = Math.max(finiteOr(input.extraMonthly ?? 0, 0), 0);
  const monthlyFees = Math.max(finiteOr(input.monthlyFees ?? 0, 0), 0);
  const upfrontFee = Math.max(finiteOr(input.upfrontFee ?? 0, 0), 0);

  const loan = price - downPayment;
  const regular = monthlyPayment(loan, annualRate, years);

  const schedule = buildSchedule(loan, annualRate, years, extraMonthly);
  const baseline =
    extraMonthly > 0 ? buildSchedule(loan, annualRate, years, 0) : schedule;

  const sum = (rows: ScheduleRow[], key: "interest" | "principal") =>
    rows.reduce((acc, row) => acc + row[key], 0);

  const totalInterest = sum(schedule, "interest");
  const baselineInterest = sum(baseline, "interest");
  const months = schedule.length;

  return {
    loan: round2(loan),
    ltv: price > 0 ? round2((loan / price) * 100) : 0,
    monthlyPayment: round2(regular),
    monthlyTotal: round2(regular + extraMonthly + monthlyFees),
    months,
    totalInterest: round2(totalInterest),
    totalPaid: round2(loan + totalInterest + upfrontFee + monthlyFees * months),
    interestSaved: round2(Math.max(baselineInterest - totalInterest, 0)),
    monthsSaved: Math.max(baseline.length - months, 0),
    schedule,
    yearly: groupByYear(schedule),
  };
}

/** Monthly instalment for several interest rates around the chosen one. */
export function rateSensitivity(
  loan: number,
  annualRate: number,
  years: number,
  deltas: number[] = [-1, 0, 1, 2]
) {
  return deltas
    .map((delta) => ({ rate: round2(annualRate + delta), delta }))
    .filter((entry) => entry.rate >= 0)
    .map((entry) => ({
      ...entry,
      payment: round2(monthlyPayment(loan, entry.rate, years)),
    }));
}

/** Largest loan for which the monthly instalment does not exceed `payment`. */
export function maxLoanForPayment(
  payment: number,
  annualRatePercent: number,
  years: number
): number {
  const n = Math.round(years * 12);
  if (payment <= 0 || n <= 0) return 0;

  const r = annualRatePercent / 100 / 12;
  if (r === 0) return round2(payment * n);

  const factor = Math.pow(1 + r, n);
  return round2((payment * (factor - 1)) / (r * factor));
}
