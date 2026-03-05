function operation(a,b,callback){
    return callback(a,b);
} 

function add(a,b){
    return a+b;
}

function multiply(a,b){
    return a*b;
}

function sub(a,b){
    return a-b;
}
console.log(operation(5,6,add));
console.log(operation(6,7,multiply));
console.log(operation(18,5,sub));