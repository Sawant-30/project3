function operation(a,b,callback){
    return callback(a,b);
} 
function multiply(a,b){
    return a*b;
};


console.log(operation(6,7,multiply));
