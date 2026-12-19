const outsideTenp = null
let userEmail;  //undefined
const bigNumber = 68666389889239990909438489390234047n
// non primitve
const heros = ["thor" , "doom" , "hulk"]; //array
let myObj = {
    name:"utkarsh",
    age:20                       //object inside curly braces
}       

const myFunction = function(){
    console.log("Hello World");
    }


// console.log(typeof bigNumber);
// console.log(typeof myFunction);

//+++++++++++++++++// memory //++++++++++++++//

let myName = "Utkarsh"
let anothername = myName
anothername = "tyagi"

// console.log(myName);
// console.log(anothername);

let userOne = {
    email:"utk@gmail.com",
    upi:"ut@sbi",
}

let userTwo = userOne

userTwo.email = "utkarsh@gmail.com"


console.log(userOne.email);
console.log(userTwo.email);