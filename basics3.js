//declearing array
let testarray = Array(6)
testarray[0] = 10
testarray[1] = 20
testarray[2] = 30
testarray[3] = 40
testarray[4] = 50
testarray[5] = 60
console.log(testarray)
console.log(testarray[3])

let testarray2 = new Array(11,22,33,44,55,66)
console.log(testarray2)
console.log(testarray2[3])

let testarray3 = [12, 24, 36, 48, 60, 72]
console.log(testarray3)
console.log(testarray3[3])

//reassigning the value
testarray3[2] = 26
console.log(testarray3)

//get length of the array
console.log(testarray3.length)

//append array at end
testarray3.push(84)
console.log(testarray3)

//delete the element from end
testarray3.pop()
console.log(testarray3)

//adding element at the begining
testarray3.unshift(0)
console.log(testarray3)

//index of array based on value
console.log(testarray3.indexOf(48))

//check element present in the array
console.log(testarray3.includes(100)) //if included return true, else false

//slice array into subarray
let testarray4 = [10,20,30,40,50,60,70]
let subtestarray4 = testarray4.slice(2,5)
console.log(subtestarray4)

//reduce method - for accumlation - sum all numbers, multiple all numbers etc
let totalSum = testarray4.reduce((sum, marks)=>sum+marks,0)
console.log(totalSum)
let totalMulti = testarray4.reduce((sum, marks)=>sum*marks,1)
console.log(totalMulti)

//filter method
let testarray5 = [12, 13, 14, 15]
console.log(testarray5.filter(score=>score%2==0))

//map method
console.log(testarray5.map(score=>score*2))

//one statement to filter array by even number, mutiply even number by 3 and sum all of them
console.log(testarray5.filter(score=>score%2==0).map(score=>score*3).reduce((sum, val)=>sum+val,0))

//sorting - string
let Fruits = ["banana", "plumb", "apple", "grapes", "mango"]
console.log(Fruits.sort()) //Ascending
console.log(Fruits.reverse()) //Decending

//sorting - numbers
let Numbers = [19, 20, 12, 13, 3]
console.log(Numbers.sort((a,b)=>a-b)) //Ascending
console.log(Numbers.sort((a,b)=>b-a)) //Decending