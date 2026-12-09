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
inventory.addProduct(new Product(4, "Watch", 3500, 15));

inventory.showProducts();

let total = inventory.getTotalInventory();
console.log("Total Inventory Value:", total);

// DOM
const productForm = document.getElementById("productForm");
const output = document.getElementById("output");

function displayProducts() {
    output.innerHTML = "";

    inventory.products.forEach(function(product) {
        const div = document.createElement("div");

        div.innerHTML = `
        <h3>${product.name} (ID: ${product.id})</h3>
        <p>Price: Rs. ${product.price}</p>
        <p>Stock: ${product.stock}</p>
        <p>Total Value: ${product.getTotalValue()}</p>
        `;

        output.appendChild(div);
    });


productForm.addEventListener("submit", function(e) {
    e.preventDefault();
   
    const id = Number(document.getElementById("prodId").value);
    const name = document.getElementById("prodName").value.trim();
    const price = Number(document.getElementById("prodPrice").value);
    const stock = Number(document.getElementById("prodStock").value);

    if (inventory.findProduct(id)) {
        alert(`ID ${id} already exists! Use a different ID!`);
        return;
    }

    const newProduct = new Product(id, name, price, stock);
    inventory.addProduct(newProduct);

    displayProducts(); // UI ko update karega.
    productForm.reset();
});

}

displayProducts();
