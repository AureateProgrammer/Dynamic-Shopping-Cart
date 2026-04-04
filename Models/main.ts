import { PhysicalProduct } from './PhysicalProduct';
import { DigitalProduct } from './DigitalProduct';
import { Product } from './product';
const products = [
    new PhysicalProduct('SKU123', 'Physical Product 1', 29.99, 2.5),
    new DigitalProduct('SKU456', 'Digital Product 1', 19.99)
];
// Use a loop to display the details of each product, calculate prices with tax, and display the final prices.
products.forEach(product => {
    console.log(product.displayDetails());
    const taxRate = 0.10;
    const priceWithTax = product.getPricewithTax(taxRate);
    console.log(`Price with tax: $${priceWithTax.toFixed(2)}`);
    if (product instanceof PhysicalProduct) {
        console.log(`Weight: ${product.getWeightInKilograms()}`);
    }
});