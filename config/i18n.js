const i18n = require('i18n');
const path = require('path');

i18n.configure({
  locales: ['en', 'ar'],
  defaultLocale: 'en',
  directory: path.join(__dirname, '../locales'),
  cookie: 'language',
  queryParameter: 'lang',
  autoReload: true,
  updateFiles: false,
  syncFiles: false,
  indent: "  ",
  extension: '.json',
  objectNotation: true,
  register: global
});

module.exports = i18n;
