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


let car1 = new Car("Toyota", "Corolla", "Black");
let car2 = new Car("Suzuki", "Swift", "White");

car1.start();

car2.stop();