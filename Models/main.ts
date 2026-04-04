import { PhysicalProduct } from './Models/PhysicalProduct';
import { DigitalProduct } from './Models/DigitalProduct';
const products = [
    new PhysicalProduct('SKU123', 'Physical Product 1', 29.99, 2.5),
    new DigitalProduct('SKU456', 'Digital Product 1', 19.99)
];

for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Price with Tax: $${product.getPricewithTax(0.08).toFixed(2)}`);
}
