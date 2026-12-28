// singleton
//Object.create

//object literals

const mySym = Symbol("key1")

const jsUser = {
    name: "utkarsh",
    "full name": "Utkarsh Tyagi",
    [mySym]: "mykey1",
    age: 20,
    location:"ghaziabad",
    email:"hitesh@google.com",
    isLoggedIn: false ,
    lastLoginDays: ["Monday","Saturday"]
}

// console.log(jsUser.email)
// console.log(jsUser["email"])
// console.log(jsUser["full name"])
// console.log(jsUser[mySym])

jsUser.email = "hitest@chatgpt.com"
//Object.freeze(jsUser)

jsUser.email = "hitest@gemini.com"
// console.log(jsUser.email);
// console.log(jsUser);

jsUser.greeting = function(){
    console.log("hello js user");
    
}
jsUser.greetingTwo = function(){
    console.log(`hello js user, ${this.name}`);
    
}
console.log(jsUser.greeting());
console.log(jsUser.greetingTwo());

