import { describe, it, expect } from "vitest";
import {
  monthlyPayment,
  buildSchedule,
  calculateMortgage,
  rateSensitivity,
  maxLoanForPayment,
} from "~/utils/mortgage";

describe("monthlyPayment", () => {
  it("matches the textbook annuity value (100 000 € / 4 % / 30 y)", () => {
    expect(monthlyPayment(100000, 4, 30)).toBeCloseTo(477.42, 2);
  });

  it("handles a zero interest rate", () => {
    expect(monthlyPayment(120000, 0, 10)).toBeCloseTo(1000, 6);
  });

  it("returns 0 for an empty loan or term", () => {
    expect(monthlyPayment(0, 4, 30)).toBe(0);
    expect(monthlyPayment(100000, 4, 0)).toBe(0);
  });
});

describe("buildSchedule", () => {
  it("repays the whole principal", () => {
    const rows = buildSchedule(100000, 4, 30);
    expect(rows).toHaveLength(360);
    expect(rows[rows.length - 1].balance).toBe(0);
    const principal = rows.reduce((acc, row) => acc + row.principal, 0);
    expect(principal).toBeCloseTo(100000, 4);
  });

  it("shortens the term with extra payments", () => {
    const plain = buildSchedule(100000, 4, 30);
    const extra = buildSchedule(100000, 4, 30, 200);
    expect(extra.length).toBeLessThan(plain.length);
    expect(extra[extra.length - 1].balance).toBe(0);
  });
});

describe("calculateMortgage", () => {
  const base = { price: 150000, downPayment: 30000, annualRate: 4, years: 30 };

  it("derives loan, LTV and totals", () => {
    const result = calculateMortgage(base);
    expect(result.loan).toBe(120000);
    expect(result.ltv).toBe(80);
    expect(result.monthlyPayment).toBeCloseTo(572.9, 1);
    expect(result.totalInterest).toBeCloseTo(86243.4, 0);
    expect(result.totalPaid).toBeCloseTo(120000 + result.totalInterest, 1);
    expect(result.yearly).toHaveLength(30);
    expect(result.yearly[29].balance).toBe(0);
  });

  it("reports savings from extra payments", () => {
    const result = calculateMortgage({ ...base, extraMonthly: 150 });
    expect(result.monthsSaved).toBeGreaterThan(0);
    expect(result.interestSaved).toBeGreaterThan(0);
  });

  it("includes fees in the total paid", () => {
    const without = calculateMortgage(base);
    const withFees = calculateMortgage({
      ...base,
      monthlyFees: 10,
      upfrontFee: 500,
    });
    expect(withFees.totalPaid).toBeCloseTo(without.totalPaid + 500 + 3600, 1);
    expect(withFees.monthlyTotal).toBeCloseTo(without.monthlyPayment + 10, 2);
  });

  it("never lets own funds exceed the price and ignores NaN", () => {
    const result = calculateMortgage({
      price: 100000,
      downPayment: 250000,
      annualRate: NaN,
      years: 20,
    });
    expect(result.loan).toBe(0);
    expect(result.monthlyPayment).toBe(0);
    expect(result.schedule).toHaveLength(0);
  });
});

describe("rateSensitivity / maxLoanForPayment", () => {
  it("grows with the rate", () => {
    const rows = rateSensitivity(100000, 4, 30);
    expect(rows.map((row) => row.rate)).toEqual([3, 4, 5, 6]);
    expect(rows[0].payment).toBeLessThan(rows[3].payment);
  });

  it("inverts monthlyPayment", () => {
    const payment = monthlyPayment(150000, 3.8, 25);
    expect(maxLoanForPayment(payment, 3.8, 25)).toBeCloseTo(150000, 0);
  });
});
