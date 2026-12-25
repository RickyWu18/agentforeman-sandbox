'use strict';

function farewell(name) {
  const target = name === undefined || name === '' ? 'World' : name;
  return `Goodbye, ${target}!`;
}

module.exports = farewell;
