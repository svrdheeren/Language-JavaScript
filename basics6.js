//String
//define string
let day = " Tuesday "
//length
console.log(day.length)
//substring
console.log(day.slice(1,4))
//get the character at index
console.log(day[1])
//trim string
console.log(day.trim())
//split string
let splitDay = day.split("s")
console.log (splitDay[0].trim())
console.log (splitDay[1].trim())

//convert string to number
let a = "23"
let aNum = parseInt(a)
console.log(aNum)
//convert number to string
console.log(aNum.toString())

//concatenate strings
let string1 = "Tuesday wholeday"
let string2 = " is funday"
let wholeString = string1+string2
console.log(wholeString)

console.log(wholeString.indexOf("day"))     //- 1st occurence of "day" which start as index 4
console.log(wholeString.indexOf("day",5))   //- occurence of day, starting form 5th index which is 2nd occurence of "day" which start as index 13
console.log(wholeString.indexOf("day", 14)) //- occurence of day, starting form 14th index which is 3rd occurence of "day" which start as index 23
console.log(wholeString.indexOf("day", 24)) //- occurence of day, starting form 24th index, since there is no more day exisits, it will give -1

//Find total coourence of characters in the string
let count = 0
let stringVal = "Tuesday wholeday is funday"
let subStringVal = "day"
let occurVal = stringVal.indexOf(subStringVal)

while (occurVal!== -1){
    count++
    occurVal = stringVal.indexOf(subStringVal, occurVal+1)
}
console.log(count)