'use strict';

function farewell(name) {
  const isMissing =
    name === undefined || name === null || (typeof name === 'string' && name.trim() === '');
  const target = isMissing ? 'World' : name;
  return `Goodbye, ${target}!`;
}

module.exports = farewell;
