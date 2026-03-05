const fs = require('fs');

// Read contents of data1.txt
fs.readFile('data1.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading data1.txt:', err);
    return;
  }

  // Write contents into data2.txt
  fs.writeFile('data2.txt', data, (err) => {
    if (err) {
      console.error('Error writing data2.txt:', err);
      return;
    }
   
    console.log('created data2.txt');
  });
});
