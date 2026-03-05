const num=[2,4,6,8];

const doubledTraditional=num.map(function(n){
    return n*2;
});

const doubledArrow = num.map(n=>n*2);

console.log("Original" ,num);

console.log("Arrow Result", doubledArrow);
