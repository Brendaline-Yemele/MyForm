// function number(num1, num2){
//  return num1+num2;
// }
// let sum= number(3,4);
// console.log(sum);

// function addTwoNumbers(){
//     let num1 = Number(prompt{"enter the first number"});
//     let num2 = Number(prompt{"enter the second number"});

//     let sum = num1 + num2;
//     console.log(sum);
    
// }

// addTwoNumbers();

// function userInformation(){
//     let userName = prompt("enter your first name");
//     let userYearOfBirth =  Number(prompt("enter year of birth"));
//     let userFavoriteColor = prompt("user favorite color is ");

//     let userAge = 2025-userYearOfBirth;

//     console.log("Hello " + userName +" You are " + userAge +" years old and your favorite color is" + userFavoriteColor);
// }
// userInformation();

// A from 80-100 , B 70-80

// const grade=100;
// let myGrade=prompt("Enter your grade");

// if(grade>=80){
//     console.log("You hava an A grade");
// }
// else if (grade>=70){
//     console.log("You have a B grade");

// }
// else if (grade <= 79){
//     console.log("You have a B grade");
// }
// else if(grade >= 45){
//     console.log("You have a C grade");
// }
// else if(grade <=69){
//     console.log("You have a C grade");
// }
// else(grade >= 45){
//     console.log("You have an E grade");
// }
//  const score =65;
// switch (true){
//     case (score>=80):
//     console.log("You have an A grade");
//     break;
//       case (score>=70):
//     console.log("You have an B grade");
//     break;
//     case (score>=50):
//     console.log("You have an C grade");
//     break;
//     default:
//         console.log("Your grade is F")
// }
//const day ="Teusday";
// const day = prompt("Enter any day of the week");
// switch (day){
//     case ("Monday"):
//     console.log("you are just starting the week");
//     break;
//      case ("Friday"):
//     console.log("You can now relax");
//     break;
//     default:
//         console.log("Get back to work");
//         break;
// // }
// var outerWear = "T-shirt";
//  function outfit() {
//     var outerWear = "sweater";

//     return outerWear;
//  }
 
//  console.log(outfit());
//  console.log(outerWear);
 

//PROGRAM TO CREATE A SIMPLE CALCULATOR
const a=prompt("Enter first number");
const o=prompt("Enter operator");
const b=prompt("Enter second number");
switch(o){
   case "+":
      console.log(a+b);
      break;
      case "-":
         console.log(a-b);
         break;
      case "*":
         console.log(a*b);
         break;
      case "/":
         console.log(a/b);
         break;if(myNumber>0){
   console.log("This is a positive number");
}
         default:
            console.log("Review your work");    
}
//REVIFYING IF A NUMBER IS +VE,-VE OR 0

const number=1000;
let myNumber=prompt("Enter your number");
if(myNumber>0){
   console.log("This is a positive number");
}
else if(myNumber=0){
   console.log("This number is zero");
}
else if(myNumber<0){
   console.log("This is a negative number");
}

