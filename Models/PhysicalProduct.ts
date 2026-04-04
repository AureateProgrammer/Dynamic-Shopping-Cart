class PhysicalProduct extends Product{
    weight : number;


    constructor(weight:number){
        super();
        this.weight = weight
    }
// Override the getPriceWithTax() method to calculate a final price that includes a 10% tax rate.
    getPricewithTax(): number {
        const taxRate = 0.10;
        return this.price + (this.price * taxRate);
    }

    getWeightInKilograms(): string {
        return `${this.weight} kg`;
    }

}