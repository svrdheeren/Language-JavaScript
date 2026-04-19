//Classes
module.exports = class Person{
    age = 25
    get location(){
        return "USA"
    }

    constructor(firstName,lastName){
        this.firstName = firstName
        this.lastName = lastName
    }
    fullName(){
        console.log(this.firstName + " " + this.lastName)
    }
}

// let person = new Person("Dheeren", "Sharma")
// console.log(person.age)
// console.log(person.location)
// console.log(person.fullName())