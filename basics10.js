//inheritance
const Person = require('./basics8')
class Pet extends Person {
    get location(){                     //overidding value in child class
        return "BlueCross"
    }
    constructor(firstName, lastName){   //child should have same constructor as parent
        super(firstName,lastName)       //need to use super keyword for parent class
    }
}

let pet = new Pet("Tommy", "Jimmy")
pet.fullName()              //from parent
console.log(pet.location)   //from child overriden