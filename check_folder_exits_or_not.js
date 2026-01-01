const fs = require('fs');

if(fs.existsSync('myFolder')){
    console.log('Folder exits!');
} else{
    console.log('Folder not found !');
}