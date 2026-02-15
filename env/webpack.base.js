const path = require('path');
module.exports = {
  entry: './src/index.js',
  output: {
    filename: '[id]-[chunkhash:5].js',
    path: path.resolve(__dirname, 'dist'),
  },
};
