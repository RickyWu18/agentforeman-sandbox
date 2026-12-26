'use strict';

function cheer(name) {
  const target = name === undefined || name === '' ? 'World' : name;
  return `Go, ${target}!`;
}

module.exports = cheer;
