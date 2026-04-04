
interface Product {
    getPricewithTax(taxRate: number): number;
}

function calculateTax(product: Product, taxRate: number): number {
    return product.getPricewithTax(taxRate);
}