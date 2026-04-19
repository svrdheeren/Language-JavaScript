//if - else condition
const flag = true
if(!flag){
    console.log("satisfied")
} else {
    console.log("not satisfied")
}

//While loop
let a = 1
let b = 5
while (b>a){
    console.log (`value of b:${b} is greater than value of a:${a}`)
    a=a+1
}

//for loop
for(let k=0; k<10; k++){
    console.log(k)
}

console.log("*******************************")
//for loop with if condition and break
let n = 0
for (let j=1; j<100; j++){
    if (j%2 == 0 && j%5 == 0){
        console.log(j)
        n++
        if(n==3)
            break
    }
}