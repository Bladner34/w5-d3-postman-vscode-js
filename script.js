'use strict'; 
const inputData2 = document.getElementById("inputData")
const person = {
    favoriteColor: "green", 
    favoriteFood: "nachos", 
    shoe: "nike", 
    address: {
        street: "audubon place", 
        city: "shoe", 
    }
}
console.log(person)

inputData2.textContent = person.favoriteColor //dot notation

const banana = person.address.city //reassigned city to key: shoe inside object and assigned that to variable. Output is the string literal within shoe. 
inputData2.textContent = person[banana] //square bracket notation; By typing in banana without quotes inside square bracket notation, it allows it to be assigned to any key inside the object, if I make it a variable and assign it to a key inside the object./
//web dev simplified: channel on youtube//