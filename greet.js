'use strict';

function greet(name) {
  const target = name === undefined || name === '' ? 'World' : name;
  return `Hello, ${target}!`;
}

module.exports = greet;
