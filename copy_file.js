const fs = require('fs');

fs.copyFileSync('data.json','data_copy.json');
console.log('File Copied!');