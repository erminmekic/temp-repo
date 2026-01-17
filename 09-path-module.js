// imports PATH module
const path = require('path')

// returns the platform-specific path separator, illustrating output variations based on the running platform.
console.log(path.sep)

// concatenates multiple path segments using the appropriate separator and normalizes the resulting path
// trailing slashes are removed for a clean path output
const filePath = path.join('/content', 'subfolder', 'test.txt')
console.log(filePath)

// retrieves the last portion of a path
const base = path.basename(filePath)
console.log(base)

// returns an absolute path, ensuring correct pathing in different environment
const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt')
console.log(__dirname)
console.log(absolute)