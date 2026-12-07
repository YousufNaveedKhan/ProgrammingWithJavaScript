// JavaScript Object
let car = {
    brand: "Toyota", 
    model: "Corolla", 
    color: "Black", 

    start: function() {
        console.log("Car started");
    }, 

    stop: function() {
        console.log("Car stopped");
    }
}


console.log(car.brand);
car.start();

class Car {
    // Properties / Attributes
    brand;
    model; 
    color;
    
    // Constructor
    constructor(brand, model, color) {
        this.brand = brand;
        this.model = model;
        this.color = color;
    }

    start() {
        console.log(`${this.model} started`);
    }

    stop() {
        console.log(`${this.model} stopped`);
    }
}

// Objects / Instance
let car1 = new Car("Toyota", "Corolla", "Black");
let car2 = new Car("Suzuki", "Swift", "White");

car1.start();

car2.stop();

class Product {
    constructor(id, name, price, stock) {
        this.id = id; 
        this.name = name; 
        this.price = price; 
        this.stock = stock;
    }

    sell(quantity) {
        if (quantity <= 0) {
            console.log("0 ya ussay kam quantity nahin hoskti")
          return false;  
        }

        if (quantity > this.stock) {
            console.log("Stock se zyada quantity nahin deskte!");
            return false;
        }

        this.stock -= quantity;
        return true;
    }

    getDetails() {
        return `${this.name} - PKR ${this.price} - ${this.stock}`;
    }

    getTotalValue() {
        return this.price * this.stock;
    }
}

let p1 = new Product(1, "Laptop", 35000, 5);
let p2 = new Product(2, "Phone", 18000, 9);

console.log(p1.getDetails());
console.log(p2.getDetails());
p1.sell(8);
console.log(p1.getDetails());
p1.sell(2);
console.log(p1.getDetails())

p2.sell(0);
console.log(p2.getDetails());
