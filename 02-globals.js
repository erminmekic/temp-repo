console.log(__dirname);
console.log(__filename);
console.log(require);
console.log(module);
console.log(process);
let i = 0;
setInterval(() => {
  if (i < 10) console.log('Hello');

  i++;
}, 500);
