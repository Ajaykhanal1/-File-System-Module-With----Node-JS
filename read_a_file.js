const fs = require('fs');

fs.readFile('myfile.txt','utf-8',(err,data)=>{
    if(err) console.log('Error',err);
    else console.log('File content :', data);
});