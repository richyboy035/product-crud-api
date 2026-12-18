
const express = require("express");

const app = express();

const PORT = 3000;

let products = [];
let nextId = 1;

// Middleware
app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Welcome to my Product API");
});

// CREATE PRODUCT
app.post("/products", (req, res) => {

    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
        return res.status(400).json({
            message: "Name, price and description are required"
        });
    }

    if (typeof name !== "string" || typeof description !== "string" ||
        typeof price !== "number" || !Number.isFinite(price) || price < 0) {
        return res.status(400).json({
            message: "Invalid product data"
        });
    }

    const newProduct = {
        id: nextId++,
        name,
        price,
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });

});

// GET ALL PRODUCTS
app.get("/products", (req, res) => {

    res.status(200).json({
        message: "Products retrieved successfully",
        products: products
    });

});

// GET PRODUCT BY ID
app.get("/products/:id", (req, res) => {

    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json({
        message: "Product retrieved successfully",
        product: product
    });

});

// UPDATE PRODUCT
app.put("/products/:id", (req, res) => {

    // Get product ID from URL
    const id = Number(req.params.id);

    // Find the product
    const product = products.find(p => p.id === id);

    // Check if product exists
    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    // Get updated information
    const { name, price, description } = req.body;

    // Validate required fields
    if (!name || price === undefined || !description) {
        return res.status(400).json({
            message: "Name, price and description are required"
        });
    }

    // Validate data types
    if (
        typeof name !== "string" ||
        typeof description !== "string" ||
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        return res.status(400).json({
            message: "Invalid product data"
        });
    }

    // Update product
    product.name = name;
    product.price = price;
    product.description = description;

    // Send response
    res.status(200).json({
        message: "Product updated successfully",
        product: product
    });

});

// DELETE PRODUCT
app.delete("/products/:id", (req, res) => {

    const id = Number(req.params.id);

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(productIndex, 1);

    res.status(200).json({
        message: "Product deleted successfully"
    });

});


// START SERVER
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
