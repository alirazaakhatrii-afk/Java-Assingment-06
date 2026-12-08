// Chap 14 to 16

// Q1
// let emptyArray = [];

// Q2
// let emptyArray = new Array();

// Q3
// let arr = ["ali", "Raza" , "Ahmed"]

// Q4
// let arr = [1, 2, 3]


// Q5
// let arr = [true ,false]

// / Q6
// let arr = [true ,false , "ali" , "Raza" , 1, 2 , null , undefined]

// Q7
// let arr = ["SSC" , "HSC" , "BCS" , "BS" , "BCOM", "MS" ]
// for (let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
    
// }

// Q8
// let stdName = ["ali" , "raza" , "khuzema" , "azahat"]
// let stdMarks = [499 , 499 , 399 , 199]

// for (let i= 0; i < stdName.length;i++) {
    
//     console.log("Score of" + stdName[i] + "is" + stdMarks[i] + "Percentage is" + stdMarks[i] / 500 * 100)
// }

// Q9
// let arr = ["red" , "Green" , "Yellow"]
// console.log(arr);

// let userColour = prompt("Enter a color 1")
// arr.unshift(userColour)
// console.log(arr);

// let adduser = prompt("Enter a color 2")
// arr.push(adduser)
// console.log(arr);

// arr.unshift("pink")
// arr.unshift("White")
// console.log(arr);

// arr.shift()
// console.log(arr)

// arr.pop()
// console.log(arr)

// let userindex = prompt("pick a number between 1 to" + arr.length)
// let color = prompt("add a color")
// arr.splice(userindex  , 0 , color)

// console.log(arr);


// let userpick = prompt("pick a number between 1 to" + arr.length)
// let delet = prompt("enter a number between 1 to " + arr.length + " to delet")
// arr.splice(userpick , delet)
// console.log(arr);


// Q10

// let arr = [90 , 80 , 70 , 60, 50, 40, 30 , 20 , 10]
// arr.sort()
// console.log(arr);

// Q11 

// let arr =["Karachi", "Lahore" , "Islamabad", "Qeutta" , "Peshawar"]
// console.log(arr);

// arr.splice(0, 3)
// console.log(arr);


// Q12
// let arr = ["This", "is", "my", "cat"];
// let result = arr.join(" ");
// console.log(result);

// Q13
// let arr = [];

// arr.push("Karachi")
// arr.push( "Lahore" )
// arr.push( "Islamabad")
// arr.push("Qeutta" )
// arr.push("Peshawar")
// console.log(arr);

// Q14
// let arr = [];

// arr.push("Karachi")
// arr.push( "Lahore" )
// arr.push( "Islamabad")
// arr.push("Qeutta" )
// arr.push("Peshawar")

// for (let i = arr.length - 1; i > 0; i--) {
//     console.log(arr[i]);
    
// }

// Q15
let arr =  ["Apple","Samsung", "Motorola", "Nokia", "Sony" , "Haier"]
document.write(arr)