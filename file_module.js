// const { readFileSync,writeFileSync, readFile, writeFile } = require("fs");

// const first = readFileSync('./content/first.txt','utf8')
// console.log(first);

const path = require('path');
readFile(path.join(__dirname, 'content', 'first.txt'), 'utf8', (err, result) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log(result);
});