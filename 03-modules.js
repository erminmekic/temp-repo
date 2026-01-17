const { john, peter } = require('./04-names');
const sayHi = require('./05-utils');
const data = require('./06-alternative-setup');
require('./07-mind-grenade'); // requiring without assigning a variable

console.log(typeof data);
console.log(sayHi)

sayHi('susan');
sayHi(john);
sayHi(peter);
