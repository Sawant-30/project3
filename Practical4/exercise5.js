  const fs = require('fs');

 const filename= 'data3.txt';

 // delete the file data3.txt

 fs.unlink( filename,(err)=>{
  if (err) {
        console.log("Error in deleting file",err);
        return;
    }

    console.log('deleted data3.txt');
    
  })