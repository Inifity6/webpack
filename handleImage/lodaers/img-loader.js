const loaderUtils = require('loader-utils');

function loader(buffer) {
  const { limit = 1000, filename = '[contenthash].[ext]' } =
    loaderUtils.getOptions(this);
  let content = null;
  if (buffer.byteLength >= limit) {
    content = getFilePath.call(this, buffer, filename);
  } else {
    content = getBase64(buffer);
  }
  return `module.exports = \`${content}\``;
}

// 处理原始数据
loader.row = true;

module.exports = loader;

function getFilePath(buffer, name) {
  const filename = loaderUtils.interpolateName(this, name, {
    content: buffer,
  });
  this.emitFile(filename, buffer);
  return filename;
}

function getBase64(buffer) {
  return `data:image/png;base64,${buffer.toString('base64')}`;
}
