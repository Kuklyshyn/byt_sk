#!/usr/bin/env node

/**
 * System Health Check Script for Topbyt
 *
 * This script performs comprehensive health checks to ensure
 * all systems are working correctly before deployment.
 */

import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";
import { join } from "path";

// Colors for console output
const colors = {
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  reset: "\x1b[0m",
  bold: "\x1b[1m",
};

// Health check results
const results = {
  passed: 0,
  failed: 0,
  warnings: 0,
  checks: [],
};

function log(message, type = "info") {
  const timestamp = new Date().toISOString();
  const color =
    type === "success"
      ? colors.green
      : type === "error"
      ? colors.red
      : type === "warning"
      ? colors.yellow
      : colors.blue;

  console.log(`${color}[${timestamp}] ${message}${colors.reset}`);
}

function addResult(name, status, message, details = null) {
  const result = {
    name,
    status,
    message,
    details,
    timestamp: new Date().toISOString(),
  };
  results.checks.push(result);

  if (status === "PASS") {
    results.passed++;
    log(`✅ ${name}: ${message}`, "success");
  } else if (status === "FAIL") {
    results.failed++;
    log(`❌ ${name}: ${message}`, "error");
    if (details) log(`   Details: ${details}`, "error");
  } else if (status === "WARN") {
    results.warnings++;
    log(`⚠️  ${name}: ${message}`, "warning");
    if (details) log(`   Details: ${details}`, "warning");
  }
}

async function checkEnvironmentVariables() {
  log("Checking environment variables...", "info");

  const requiredVars = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "BASE_URL"];

  const optionalVars = ["RESEND_API_KEY", "GOOGLE_ANALYTICS_ID"];

  let allRequired = true;

  for (const varName of requiredVars) {
    if (process.env[varName]) {
      addResult("Environment", "PASS", `${varName} is set`);
    } else {
      addResult("Environment", "FAIL", `${varName} is missing`);
      allRequired = false;
    }
  }

  for (const varName of optionalVars) {
    if (process.env[varName]) {
      addResult("Environment", "PASS", `${varName} is set (optional)`);
    } else {
      addResult("Environment", "WARN", `${varName} is not set (optional)`);
    }
  }

  return allRequired;
}

async function checkSupabaseConnection() {
  log("Checking Supabase connection...", "info");

  try {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      addResult("Supabase", "FAIL", "Missing Supabase credentials");
      return false;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Test basic connection
    const { data, error } = await supabase
      .from("profiles")
      .select("count")
      .limit(1);

    if (error) {
      addResult(
        "Supabase",
        "FAIL",
        "Database connection failed",
        error.message
      );
      return false;
    }

    addResult("Supabase", "PASS", "Database connection successful");

    // Test authentication
    const { data: authData, error: authError } =
      await supabase.auth.getSession();

    if (authError) {
      addResult(
        "Supabase Auth",
        "WARN",
        "Auth check failed",
        authError.message
      );
    } else {
      addResult("Supabase Auth", "PASS", "Auth service accessible");
    }

    // Test storage
    const { data: buckets, error: storageError } =
      await supabase.storage.listBuckets();

    if (storageError) {
      addResult(
        "Supabase Storage",
        "WARN",
        "Storage check failed",
        storageError.message
      );
    } else {
      const hasAdImages = buckets.some((bucket) => bucket.name === "ad-images");
      if (hasAdImages) {
        addResult("Supabase Storage", "PASS", "ad-images bucket exists");
      } else {
        addResult("Supabase Storage", "WARN", "ad-images bucket not found");
      }
    }

    return true;
  } catch (error) {
    addResult("Supabase", "FAIL", "Connection test failed", error.message);
    return false;
  }
}

async function checkDatabaseSchema() {
  log("Checking database schema...", "info");

  try {
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_ANON_KEY
    );

    // Check required tables exist
    const tables = ["profiles", "ads", "contacts", "categories", "regions"];

    for (const table of tables) {
      try {
        const { data, error } = await supabase.from(table).select("*").limit(1);

        if (error && error.code === "PGRST116") {
          addResult(
            "Database Schema",
            "FAIL",
            `Table '${table}' does not exist`
          );
        } else if (error) {
          addResult(
            "Database Schema",
            "WARN",
            `Table '${table}' access issue`,
            error.message
          );
        } else {
          addResult(
            "Database Schema",
            "PASS",
            `Table '${table}' exists and accessible`
          );
        }
      } catch (err) {
        addResult(
          "Database Schema",
          "FAIL",
          `Error checking table '${table}'`,
          err.message
        );
      }
    }

    return true;
  } catch (error) {
    addResult("Database Schema", "FAIL", "Schema check failed", error.message);
    return false;
  }
}

async function checkFileSystem() {
  log("Checking file system...", "info");

  const requiredFiles = [
    "nuxt.config.ts",
    "package.json",
    "app/app.vue",
    "layouts/default.vue",
    "pages/index.vue",
  ];

  const requiredDirs = [
    "components",
    "composables",
    "pages",
    "layouts",
    "assets",
  ];

  let allFilesExist = true;

  for (const file of requiredFiles) {
    try {
      readFileSync(join(process.cwd(), file));
      addResult("File System", "PASS", `File '${file}' exists`);
    } catch (error) {
      addResult("File System", "FAIL", `File '${file}' missing`);
      allFilesExist = false;
    }
  }

  // Check for deployment configs
  const deploymentFiles = ["netlify.toml"];
  let hasDeploymentConfig = false;

  for (const file of deploymentFiles) {
    try {
      readFileSync(join(process.cwd(), file));
      addResult("Deployment Config", "PASS", `${file} exists`);
      hasDeploymentConfig = true;
    } catch (error) {
      // Not an error, just checking
    }
  }

  if (!hasDeploymentConfig) {
    addResult(
      "Deployment Config",
      "PASS",
      "Using default Nuxt deployment (no config file needed)"
    );
  }

  return allFilesExist;
}

async function checkBuildConfiguration() {
  log("Checking build configuration...", "info");

  try {
    const packageJson = JSON.parse(
      readFileSync(join(process.cwd(), "package.json"), "utf8")
    );

    // Check required dependencies
    const requiredDeps = ["@nuxtjs/supabase", "@nuxtjs/tailwindcss", "nuxt"];

    for (const dep of requiredDeps) {
      if (packageJson.dependencies && packageJson.dependencies[dep]) {
        addResult("Dependencies", "PASS", `${dep} is installed`);
      } else if (
        packageJson.devDependencies &&
        packageJson.devDependencies[dep]
      ) {
        addResult("Dependencies", "PASS", `${dep} is installed (dev)`);
      } else {
        addResult("Dependencies", "FAIL", `${dep} is missing`);
      }
    }

    // Check build scripts
    if (packageJson.scripts && packageJson.scripts.build) {
      addResult("Build Scripts", "PASS", "Build script exists");
    } else {
      addResult("Build Scripts", "FAIL", "Build script missing");
    }

    return true;
  } catch (error) {
    addResult(
      "Build Configuration",
      "FAIL",
      "Cannot read package.json",
      error.message
    );
    return false;
  }
}

async function checkSEOConfiguration() {
  log("Checking SEO configuration...", "info");

  try {
    // Check robots.txt
    try {
      readFileSync(join(process.cwd(), "public", "robots.txt"));
      addResult("SEO", "PASS", "robots.txt exists");
    } catch (error) {
      addResult("SEO", "WARN", "robots.txt missing");
    }

    // Check sitemap configuration
    const nuxtConfig = readFileSync(
      join(process.cwd(), "nuxt.config.ts"),
      "utf8"
    );

    if (
      nuxtConfig.includes("@nuxtjs/sitemap") ||
      nuxtConfig.includes("sitemap")
    ) {
      addResult("SEO", "PASS", "Sitemap configuration found");
    } else {
      addResult("SEO", "WARN", "Sitemap configuration not found");
    }

    return true;
  } catch (error) {
    addResult("SEO", "FAIL", "SEO check failed", error.message);
    return false;
  }
}

async function generateReport() {
  log("Generating health check report...", "info");

  const report = {
    timestamp: new Date().toISOString(),
    summary: {
      total: results.checks.length,
      passed: results.passed,
      failed: results.failed,
      warnings: results.warnings,
      success_rate: Math.round((results.passed / results.checks.length) * 100),
    },
    checks: results.checks,
    recommendations: [],
  };

  // Add recommendations based on failures
  if (results.failed > 0) {
    report.recommendations.push("Address all failed checks before deployment");
  }

  if (results.warnings > 0) {
    report.recommendations.push("Review warnings and address if necessary");
  }

  if (report.summary.success_rate < 90) {
    report.recommendations.push(
      "Success rate below 90% - not recommended for production"
    );
  }

  // Write report to file
  try {
    const fs = await import("fs/promises");
    await fs.writeFile(
      "health-check-report.json",
      JSON.stringify(report, null, 2)
    );
    addResult("Report", "PASS", "Health check report generated");
  } catch (error) {
    addResult("Report", "WARN", "Could not write report file", error.message);
  }

  return report;
}

async function main() {
  console.log(
    `${colors.bold}${colors.blue}🏥 Topbyt System Health Check${colors.reset}`
  );
  console.log(
    `${colors.blue}Starting comprehensive system health check...${colors.reset}\n`
  );

  // Run all health checks
  await checkEnvironmentVariables();
  await checkFileSystem();
  await checkBuildConfiguration();
  await checkSupabaseConnection();
  await checkDatabaseSchema();
  await checkSEOConfiguration();

  // Generate final report
  const report = await generateReport();

  // Print summary
  console.log(`\n${colors.bold}📊 Health Check Summary${colors.reset}`);
  console.log(`Total Checks: ${report.summary.total}`);
  console.log(`${colors.green}Passed: ${report.summary.passed}${colors.reset}`);
  console.log(`${colors.red}Failed: ${report.summary.failed}${colors.reset}`);
  console.log(
    `${colors.yellow}Warnings: ${report.summary.warnings}${colors.reset}`
  );
  console.log(`Success Rate: ${report.summary.success_rate}%`);

  // Deployment recommendation
  console.log(`\n${colors.bold}🚀 Deployment Recommendation${colors.reset}`);

  if (report.summary.failed === 0 && report.summary.success_rate >= 90) {
    console.log(`${colors.green}✅ READY FOR DEPLOYMENT${colors.reset}`);
    console.log(
      "All critical checks passed. System is ready for production deployment."
    );
  } else if (report.summary.failed === 0) {
    console.log(`${colors.yellow}⚠️  DEPLOYMENT WITH CAUTION${colors.reset}`);
    console.log(
      "No critical failures, but some warnings exist. Review before deployment."
    );
  } else {
    console.log(`${colors.red}❌ NOT READY FOR DEPLOYMENT${colors.reset}`);
    console.log(
      "Critical failures detected. Address all failed checks before deployment."
    );
  }

  // Print recommendations
  if (report.recommendations.length > 0) {
    console.log(`\n${colors.bold}💡 Recommendations${colors.reset}`);
    report.recommendations.forEach((rec, index) => {
      console.log(`${index + 1}. ${rec}`);
    });
  }

  console.log(
    `\n${colors.blue}📄 Detailed report saved to: health-check-report.json${colors.reset}`
  );

  // Exit with appropriate code
  process.exit(report.summary.failed > 0 ? 1 : 0);
}

// Handle errors
process.on("unhandledRejection", (error) => {
  log(`Unhandled error: ${error.message}`, "error");
  process.exit(1);
});

// Run health check
main().catch((error) => {
  log(`Health check failed: ${error.message}`, "error");
  process.exit(1);
});
