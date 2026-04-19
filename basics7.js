//Javascript Object
let person = {
    firstName: "Dheeren",   //in object, you can include string
    lastName: "Sharma",
    age: 25,                //in object, you can include integer
    fullName: function(){   //in object, you can also include function
        console.log(this.firstName + " " + this.lastName) //to use property within object then use "this" keyword
    }
}
console.log(person)
console.log(person.fullName())

//fetch property value
console.log(person.firstName)
console.log(person['firstName'])

//add new property to object
person.gender = "female"
console.log(person)

//update the property value
person.gender = "male"
console.log(person)

//Delete the property
delete person.gender
console.log(person)

//property exists in the object
console.log('gender' in person)
console.log('firstName' in person)

//print property values
for (let key in person){
    console.log(person[key])
}