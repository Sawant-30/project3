const fs = require('fs');

// Text to append
const textToAppend = "Appending file in node js ";

// Append the contents to data2.txt
fs.appendFile('data2.txt', textToAppend, (err) => {
  if (err) {
    console.error('Error appending to data2.txt:', err);
    return;
  }

  console.log('updated data2.txt');
});
