'use strict';

const farewell = require('./farewell');

function timeGreeting(hour) {
  if (hour >= 5 && hour < 12) return 'Have a good morning.';
  if (hour >= 12 && hour < 18) return 'Have a good afternoon.';
  if (hour >= 18 && hour < 22) return 'Have a good evening.';
  return 'Good night.';
}

function farewellWithTime(name) {
  return `${farewell(name)} ${timeGreeting(new Date().getHours())}`;
}

module.exports = farewellWithTime;
