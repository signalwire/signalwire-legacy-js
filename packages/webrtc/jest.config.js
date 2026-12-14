module.exports = {
  moduleNameMapper: {
    // Map every "uuid" import to core's copy so jest.mock('uuid') also replaces the one core calls.
    uuid: require.resolve('uuid', { paths: [`${__dirname}/../core`] }),
  },
  transform: {
    '\\.[jt]sx?$': ['babel-jest', { configFile: './../../babel.config.js' }],
  },
  testMatch: ['<rootDir>/src/**/*.test.ts'],
  setupFiles: ['./src/setupTests.ts'],
}
