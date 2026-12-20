module.exports = {
	preset: "ts-jest",
	testEnvironment: "node",
	testTimeout: 30000,
	modulePathIgnorePatterns: ["dist"],
	globalSetup: "<rootDir>/tst/test-utilities/Setup.ts",
	globalTeardown: "<rootDir>/tst/test-utilities/Teardown.ts"
}