// let age = 20
// if (age >= 18) {
//   console.log("You are eligible to vote.");
// } else {
//   console.log("You are not old enough to vote.");
// }

// let tempature = 30

// if(tempature <= 25){
//     console.log ('BRRRRR');
// } else {
//     console.log('its not that cold');
// }

// let choice = prompt("Choose an option: 1. Start 2. Settings 3. Exit");
 
// switch (choice) {
//   case '1':
//     console.log("Starting the game...");
//     break;
//   case '2':
//     console.log("Opening settings...");
//     break;
//   case '3':
//     console.log("Exiting the game...");
//     break;
//   default:
//     console.log("Invalid option, please try again.");
// }

// let isLoggedIn = true;
// let isAdmin =true;
// if(isLoggedIn && isAdmin){
//     console.log('Welcome,admin.')
// }

// let hasMembership = false;
// let hasCoupon = true;

// if(hasMembership || hasCoupon) {
//     console.log('You are eligible fora  discount.');
// }

let person = {
    firstName:"John",
    lastName:"Doe",
    age:30,
    greet:function(){
        console.log(`Hello, my name is ${this.firstName}
            ${this.lastName}.`)
    }
}
let animal = {
    name:'Ulysses',
    color: 'grey',
    age: 0,
    isFriendlyL:true,
    toys:['blanket', 'ball', 'fishy'],
    breed:'Torty',
    previousOwner:{firstName:'Paul',
        lastName:'Chapman'
    },
    greet:function(){
        console.log('Meow')
    }
}
person.greet()

animal.color()