module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['./jest.setup.js'],
  // Metro resolves the SDK's "react-native" entry; make Jest match it.
  moduleNameMapper: {
    '^@straitlink/react-native$': '<rootDir>/node_modules/@straitlink/react-native/dist/index.native.js',
  },
  // These ship untranspiled ESM; let babel-jest handle them.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|@straitlink|react-native-screens|react-native-safe-area-context)/)',
  ],
};
