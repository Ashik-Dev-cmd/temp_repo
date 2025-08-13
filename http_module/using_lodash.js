const l = require('lodash');
const arr = [1,[2,[3,[4]]]];

const newarr = l.flattenDeep(arr);

console.log(newarr);