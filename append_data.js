const fs = require('fs');
fs.appendFileSync('myfile.txt','\n This is a appended text.');
console.log("\n File appended SUccessfully")