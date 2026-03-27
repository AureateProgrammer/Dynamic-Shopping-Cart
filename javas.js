// 1. Cache the elements
let listItems = document.getElementsByClassName('listItems');
let listTitle = document.getElementById('header'); // Grab the single ID
let titleElement = document.getElementById('pageTitle');
let ul = document.getElementById('pageList');

// 2. Log to check (Check your Browser Console!)
console.log(titleElement.textContent);

listTitle.textContent = 'Water Garbage';
let newLI = document.createElement('li');
newLI.textContent = 'Four';
newLI.className = 'listItems';
ul.appendChild(newLI);

let btn = 
document.getElementById('myButton')

let addBtn = document.getElementById('add')
let subBTN = document.getElementById('sub')
let counting = document.getElementById
btn.addEventListener(
    'click', function() {
        alert('You clicked me');
    }
)