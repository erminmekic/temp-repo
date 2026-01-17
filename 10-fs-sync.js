const {readFileSync, writeFileSync} = require('fs')

// readFileSync(path, encoding)
const first = readFileSync('./content/first.txt', 'utf-8')
console.log(first)

const second = readFileSync('./content/second.txt', 'utf-8')
console.log(second)

// writeFileSync (path, value)
writeFileSync('./content/result-sync.txt', `hehe`)

// overwrites if file is already existing and no options are used
// options: {flag: 'a'} -> appends
writeFileSync('./content/result-sync.txt', `Here is the result: ${first}, ${second}`, {flag: 'a'})
