

const fs = require('fs');

//rename the file to data3.txt
 fs.rename('data2.txt','data3.txt',(err)=>{

    if (err){
        console.log("Error renaming file" ,err);
        return;
    }

    console.log('renamed data2.txt to data3.txt');

 })
 