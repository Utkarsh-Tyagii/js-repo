// objects continued
//const tinderUser = new Object()    // singleton
const tinderUser = {}         // non singleton
tinderUser.id = "123"
tinderUser.name = "sammy"
tinderUser.isLoggedIn = false

//console.log(tinderUser);

const regularUser =  {
    fullname : {
        userfullname :{
            firstname: "utkarsh",
            lastname : "tyagi"
        }
    }
}

//console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1:"a",2:"b"}
const obj2 = {3:"a",4:"b"}
const obj4 = {5:"a",6:"b"}

//const obj3 = {obj1,obj2}
//const obj3 = Object.assign({},obj1,obj2,obj4)

const obj3 = {...obj1,...obj2}
//console.log(obj3);

// array of objects case 
// users array 
// users[1].email

// console.log(tinderUser);
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

//console.log(tinderUser.hasOwnProperty('isLogged'));

const course = {
    coursename:"js in hindi",
    price:"999",
    courseInstructor:"hitesh",
}
//course.courseInstructor

const{courseInstructor: teacher}= course
//console.log(courseInstructor);
console.log(teacher);

// {
//     "name": "utkarsh",
//     "coursename": "js in hindi",
//     "price": "free",
// }
