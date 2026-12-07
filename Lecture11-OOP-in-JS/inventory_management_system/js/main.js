class Product {
    constructor(id, name, price, stock) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    getDetails() {
        return `${this.name} - Rs. ${this.price} - Stock: ${this.stock}`;
    }

    sell(quantity) {
        if (quantity <= 0) {
            console.log("Invalid quantity"); 
            return false;
        }

        if (quantity > this.stock) {
            console.log("Insufficient Stock!");
            return false;
        }

        this.stock -= quantity;

        return true;
    }

    getTotalValue() {
        return this.price * this.stock;
    }
}

class Inventory {
    constructor() {
        this.products = [];
    }
    
    addProduct(product) {
        this.products.push(product)
        console.log("Product added successfully!");
    }

    showProducts() {
        console.log("---- All Products ----");
        this.products.forEach(function(product) {
            console.log(product.getDetails())
        });
    }

    findProduct(id) {
        return this.products.find(function(product) {
            return product.id === id;
        });
    }

    sellProduct(id, quantity) {
        const product = this.findProduct(id);   

        if (product) {
            product.sell(quantity);
        }else {
            console.log("Product not found");
        }
    }

    getTotalInventory() {
        return this.products.reduce(function(total, product) {
            return total + product.getTotalValue();
        }, 0);
    }
}

// Inventory Class 
const inventory = new Inventory();

inventory.addProduct(new Product(1, "Laptop", 25000, 10));
inventory.addProduct(new Product(2, "Mobile", 15000, 5));
inventory.addProduct(new Product(3, "Charger", 1500, 20));

inventory.showProducts();

let total = inventory.getTotalInventory();
console.log("Total Inventory Value:", total);