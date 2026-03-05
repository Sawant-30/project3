
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter a number  ', (num) => {
   num = parseInt(num);

  for (let i=num; i>=1; i--){
    console.log(String(num).repeat(i));
    
  }
  r1.close();
});