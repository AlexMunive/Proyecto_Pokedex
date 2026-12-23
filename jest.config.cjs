module.exports = {
  preset: "jest-expo",
  testMatch: ["<rootDir>/src/**/*.test.js"],
  collectCoverageFrom: [
    "App.tsx",
    "index.ts",
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
  ],
  coverageReporters: ["text", "text-summary", "lcov"],
  coverageThreshold: {
    global: {
      branches: 81,
      functions: 81,
      lines: 81,
      statements: 81,
    },
  },
};
