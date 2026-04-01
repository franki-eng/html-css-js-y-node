const fs = require('fs');

const content = fs.readFileSync('README.md', 'utf-8'); 

const words = content.split(' ');
// forma que podria servir
/* 
const reactWordCount = words.filter(word =>{
    return word.toLowerCase().includes('react');
}).length; */

const reactWordCount = content.match(/react/gi ?? []).length;


console.log(reactWordCount);