const cssnano = require('cssnano');
const defaultPreset = require('cssnano/presets/default');

module.exports = {
  plugins: [
    cssnano({
      preset: defaultPreset()
    })
  ]
};
