// Packages in `node_modules` that Babel must transform
const sourcePackages = [
  'min-indent',
  'react-docgen',
  'strip-indent',
];

/** @type {import('jest').Config} */
export default {
  roots: [
    '<rootDir>/src',
  ],
  testMatch: [
    '**/*.test.js',
  ],
  transformIgnorePatterns: [
    `node_modules/(?!(${sourcePackages.join('|')})/)`,
  ],
  verbose: true,
};
