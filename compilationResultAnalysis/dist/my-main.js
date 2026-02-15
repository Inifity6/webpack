// 合并两个模块
// index.js 模块
// a.js 模块
(function (modules) {
  // 用于缓存模块的导出结果
  var moduleExports = {};
  // require函数相当于是运行一个模块，de得到模块导出结果
  function require(moduleId) {
    // moduleId就是模块路径
    if (moduleExports[moduleId]) {
      // 检查是否有缓存
      return moduleExports[moduleId];
    }
    // 得到该模块对应的函数
    var func = modules[moduleId];
    var module = {
      exports: {},
    };
    // 运行模块
    func(module, module.exports, require);
    // 得到模块的导出结果
    var result = module.exports;
    // 缓存起来
    moduleExports[moduleId] = result;
    return result;
  }
  // 执行入口模块
  return require('./src/index.js');
})({
  // 该对象保存了所有的模块，以及模块对应的代码
  './src/a.js': function (module, exports) {
    eval(
      'console.log("a module");\nmodule.exports = "a";//# sourceURL=webpack:///./src/a.js'
    );
  },
  './src/index.js': function (module, exports, require) {
    eval(
      'console.log("index module");\nvar a = require("./src/a.js");\na.abc();\nconsole.log(a);//# sourceURL=webpack:///./src/index.js'
    );
  },
});
