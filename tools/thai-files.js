// Loads the Thai course's files into global.window, in the order app/langs.js gives, for the tools here.
const path = require('path');
const CONTENT = /app\/(course|dialogues|drills|songs|letters|more[\w-]*|texts|drills-a2)\.js$/;
exports.load = () => {
  global.window = global.window || {};
  const root = path.join(__dirname, '..');
  require(path.join(root, 'app/langs.js'));
  for (const f of window.LANGS.th.files) if (CONTENT.test(f)) require(path.join(root, f));
};
