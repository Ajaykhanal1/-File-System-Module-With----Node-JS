const fs = require('fs');
const data ={
    name: "Ajay",
    age:22
};

fs.writeFileSync('data.json',JSON.stringify(data));

const jsonData = fs.readFileSync('data.json', 'utf-8');
console.log(JSON.parse(jsonData));