const fs = require('fs');

// Content to write into the file
const content = 'File Operations in NodeJs';

// Write the file using fs.writeFile()
fs.writeFile('data1.txt', content, (err) => {
  if (err) {
    console.error('Error creating file:', err);
  } else {
    console.log('created data1.txt');
  }
});