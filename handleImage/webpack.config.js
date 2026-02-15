module.exports = {
  mode: 'development',
  module: {
    rules: [
      {
        test: /\.(png)|(jpg)|(jpeg)|(gif)$/,
        use: [
          {
            loader: './lodaers/img-loader.js',
            options: {
              limits: 3000,
              filename: 'img-[contenthash:6].[ext]',
            },
          },
        ],
      },
    ],
  },
};
