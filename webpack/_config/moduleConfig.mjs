/** @typedef {import('webpack').Configuration['module']} WebpackModuleConfig */

/**
 * @param {Environment} environment
 * @returns {WebpackModuleConfig}
 */
export const moduleConfig = (environment) => ({
  rules: [
    {
      exclude: /node_modules/,
      test: /\.(js|jsx)$/,
      use: [
        {
          loader: 'babel-loader',
          options: {
            // The Babel environment follows the webpack mode. Without it Babel falls back to `development`,
            // and the automatic JSX runtime then emits `jsxDEV()` calls, which React does not provide
            // in a production build.
            envName: environment.WEBPACK_MODE,
          },
        },
      ],
    },
    {
      test: /\.css$/i,
      use: ['style-loader', 'css-loader'],
    },
  ],
});
