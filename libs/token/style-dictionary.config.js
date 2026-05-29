const StyleDictionary = require('style-dictionary');

module.exports = {
  source: ['libs/token/src/**/*.json'],

  platforms: {
    scss: {
      transformGroup: 'scss',
      buildPath: 'libs/token/src/lib/',
      files: [
        {
          destination: '_tokens.scss',
          format: 'scss/variables',
        },
      ],
    },

    css: {
      transformGroup: 'css',
      buildPath: 'libs/token/src/lib/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
        },
      ],
    },
  },
};
