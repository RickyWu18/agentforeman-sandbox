'use strict';

const greet = require('./greet');

function shout(name) {
  return greet(name).toUpperCase();
}

module.exports = shout;
