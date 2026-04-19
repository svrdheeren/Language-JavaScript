//scope difference between var, let and constant
//**************VAR************/
//var scope can be global if it is decleared globally or within function if it is defined within function
var greet = "Good Morning" //global level
console.log(greet) //Give Good Morning, as scope is in globl

function returnsring(){
    var greet = "Good Afternoon" //under function
    return greet
}
console.log(returnsring()) //give Good Afternoon, as scope is under function

if (true){
    var greet = "Good Night" //under block {}
}
console.log(greet) //give Good Night, var scope is not under block so it will change based on value assigned under if condition

//**************LET************/
//let scope can be global if it is decleared globally or within block {} if it is defined within block
let greeting = "Good Morning" //global level
console.log(greeting) //Give Good Morning, as scope is in globl

function returnsring(){
    let greeting = "Good Afternoon" //under function
    return greeting
}
console.log(returnsring()) //give Good Afternoon, as scope is within block under function

if (true){
    let greeting = "Good Night" //under block {}
    console.log(greeting) //give Good Night as scope is within bloack
}
console.log(greeting) //give Good Morning again, let scope is under block so it will not changed based on if bloack, whatever assigned inside if block remain inside that block

//**************CONST************/
//Const is same as let, accept value cannot be reassinged
const greetings = "Good Morning" //global level
//greetings = "Very Good Morning" - this will throw error

console.log(greetings) //Give Good Morning, as scope is in globl

function returnsring(){
    const greetings = "Good Afternoon" //under function
    return greetings
}
console.log(returnsring()) //give Good Afternoon, as scope is within block under function

if (true){
    const greetings = "Good Night" //under block {}
    console.log(greetings) //give Good Night as scope is within bloack
}
console.log(greetings) //give Good Morning again, let scope is under block so it will not changed based on if bloack, whatever assigned inside if block remain inside that block
