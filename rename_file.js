const fs = require('fs');

fs.renameSync('myfile.txt','file.txt');
console.log("Renamed Successfully!")