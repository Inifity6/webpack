module.exports = class fileListPlugin {
  constructor(filename = 'fileList.txt') {
    this.filename = filename;
  }

  apply(compiler) {
    compiler.hooks.emit.tap('fileListPlugin', (complation) => {
      const fileList = [];
      for (const key in complation.assets) {
        let content = `【${key}】
大小：${complation.assets[key].size() / 1000}kb`;
        fileList.push(content);
      }
      const str = fileList.join('\n\n');
      complation.assets[this.filename] = {
        source() {
          return str;
        },
        size() {
          return str.length;
        },
      };
    });
  }
};
