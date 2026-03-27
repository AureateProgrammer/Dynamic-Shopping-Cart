const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
let totalPrice = 0;
 
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
 
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

function addItem(){
  const productName = productNameInput.value.trim();
const productPrice = parseFloat(productPriceInput.value);

};
const item = document.createElement('li');
item.dataset.price = productPrice.toString();
item.textContent = `${productName} - $${productPrice.toFixed(2)} `;

if (!productName || Number.isNaN(productPrice) || productPrice < 0) {
  return;
}