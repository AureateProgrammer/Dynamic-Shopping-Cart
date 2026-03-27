// let title = document.getElementById('title');

// console.log(title);

// let textBoxes = document.getElementById("textBox")
// document.getElementsByTagName
// console.log(textBoxes);

// let getSomething = document.querySelectorAll('.texBox');
// console.log(getSomething);

// let title = document.getElementById("title");
// let input = document.getElementById("inputBox");
// let form = document.querySelector('form')
// form.addEventListener('submit',function(){})
// function handleSubmit(event){
//     event.preventDefault();
//     console.log(input.value)
// }




const productList = document.getElementById('product-list');
const addProductButton = document.getElementById('add-product');

// Event delegation for the product list
productList.addEventListener('click', (event) => {
if (event.target.classList.contains('add-to-cart')) {
const productId = event.target.closest('li').dataset.id;
console.log(`Added product ${productId} to cart.`);
}
});

// Dynamically add a new product
addProductButton.addEventListener('click', () => {
const newProduct = document.createElement('li');
newProduct.dataset.id = '3';
newProduct.innerHTML = 'Product 3 <button class="add-to-cart">Add to Cart</button>';
productList.appendChild(newProduct);
});