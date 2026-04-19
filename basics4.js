//Functions
//traditional way
function add(a,b){
    return a+b
}
let sum = add(2,3)
console.log(sum)

//Anynomus Function
let sumofIntegers = function (c,d) {
    return c+d
}
console.log(sumofIntegers(4,5))

//Anynomus function with fat pipe operator
let sumofNumbers = (e,f)=>e+f
console.log(sumofNumbers(6,7))