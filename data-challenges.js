// ==========================================
// CHALLENGE 1: FIND EXPENSIVE PRODUCTS
// ==========================================

// Sample data
let products = [
    { name: "Laptop", price: 250000 },
    { name: "Mouse", price: 5000 },
    { name: "Keyboard", price: 15000 },
    { name: "Phone", price: 180000 },
    { name: "USB Cable", price: 3000 }
];

// Approach: I will loop through the products and check
// which products have a price greater than 10,000.
// I will collect those products in a new array.

let expensiveProducts = [];

for (let i = 0; i < products.length; i++) {

    if (products[i].price > 10000) {
        expensiveProducts.push(products[i].name);
    }

}

console.log("Challenge 1 - Expensive products:", expensiveProducts);


// ==========================================
// CHALLENGE 2: FIND STUDENTS WHO PASSED
// ==========================================

// Sample data
let students = [
    { name: "John", score: 75 },
    { name: "Mary", score: 42 },
    { name: "Peter", score: 85 },
    { name: "Sarah", score: 35 },
    { name: "David", score: 60 }
];

// Approach: I will go through each student using a loop.
// I will check if their score is 50 or above.
// If they pass, I will add their name to a new array.

let passedStudents = [];

for (let i = 0; i < students.length; i++) {

    if (students[i].score >= 50) {
        passedStudents.push(students[i].name);
    }

}

console.log("Challenge 2 - Students who passed:", passedStudents);


// ==========================================
// CHALLENGE 3: GROUP PRODUCTS BY CATEGORY
// ==========================================

// Sample data
let items = [
    { name: "Laptop", category: "Electronics" },
    { name: "Shirt", category: "Clothing" },
    { name: "Phone", category: "Electronics" },
    { name: "Rice", category: "Food" },
    { name: "Shoes", category: "Clothing" }
];

// Approach: I will create an object with different categories.
// I will loop through the items and check their categories.
// Each item will be added to the correct category.

let groupedItems = {
    Electronics: [],
    Clothing: [],
    Food: []
};

for (let i = 0; i < items.length; i++) {

    let category = items[i].category;

    groupedItems[category].push(items[i].name);

}

console.log("Challenge 3 - Grouped products:", groupedItems);


// ==========================================
// CHALLENGE 4: FIND THE MOST EXPENSIVE PRODUCT
// ==========================================

// Sample data
let shopProducts = [
    { name: "Laptop", price: 250000 },
    { name: "Phone", price: 180000 },
    { name: "Tablet", price: 120000 },
    { name: "Headphones", price: 35000 },
    { name: "Keyboard", price: 15000 }
];

// Approach: I will start by assuming the first product has the highest price.
// I will use a loop to check the other products.
// If I find a product with a higher price, I will update the result.
// At the end, I will display the most expensive product.

let mostExpensive = shopProducts[0];

for (let i = 1; i < shopProducts.length; i++) {

    if (shopProducts[i].price > mostExpensive.price) {
        mostExpensive = shopProducts[i];
    }

}

console.log("Challenge 4 - Most expensive product:", mostExpensive);