/**
 * Reference @link https://github.com/storybookjs/storybook/issues/5250
 */
function DisableWarnings(options) {
}

DisableWarnings.prototype.apply = function(compiler) {
  compiler.plugin("emit", function(compilation, cb) {
    compilation.warnings = [];
    cb();
  });
};

module.exports = DisableWarnings;