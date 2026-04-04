
// displayDetails() - a method that returns a formatted string with the product’s details.

class Product {
    sku: string;
    name: string;
    price: number;

    constructor(sku: string, name: string, price: number) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }

    displayDetails(): string {
        return `Product SKU: ${this.sku}, Name: ${this.name}, Price: $${this.price.toFixed(2)}`;
    }
    getPricewithTax(tax:number): number {
        return this.price + (this.price * tax);
    }

}

