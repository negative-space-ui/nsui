import type { Config } from 'jest'

const config: Config = {
  rootDir: '.',
  testEnvironment: 'jsdom',

  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.json' }]
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.css$': '<rootDir>/__mocks__/styleMock.ts'
  },
  testMatch: ['**/*.spec.{ts,tsx}']
}

export default config
