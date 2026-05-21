import Product from '../models/Product.js';
/// GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
    try {
        // Product.find() means "get all documents from products collection"
        // returns an array of all products
        // if database is empty it returns an empty array []
        const products = await Product.find();

        // 200 means OK — everything worked fine
        // .json() converts the array to JSON and sends it back
        res.status(200).json(products);
    } catch (error) {
        // 500 means Internal Server Error — something broke on server side
        res.status(500).json({ message: error.message });
    }
};
// FUNCTION 2 — GET ONE PRODUCT BY ID
// URL:    GET /api/products/:id
// JOB:    find and return one specific product
// ─────────────────────────────────────────────────────
const getProductById = async (req, res) => {
    try {
        // req.params.id gets the id value from the URL
        // example: if URL is /api/products/64abc123
        // then req.params.id = "64abc123"
        const product = await Product.findById(req.params.id);

        // if no product found with that id send 404
        // 404 means Not Found
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // product found — send it back with status 200
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        // req.body contains the data you sent from Postman
        // example: { "name": "Headphones", "price": 129.99, ... }
        // express.json() in server.js is what makes req.body work
        // Product.create() validates the data then saves it to MongoDB

        const product = await Product.create(req.body);

        // 201 means Created — a new resource was successfully created
        // this is different from 200 — use 201 specifically for POST
        res.status(201).json(product);
    } catch (error) {
        // 400 means Bad Request — the data you sent was wrong or incomplete
        // example: you forgot to send the price field
        res.status(400).json({ message: error.message });
    }
};
// FUNCTION 4 — UPDATE AN EXISTING PRODUCT
// URL:    PUT /api/products/:id
// JOB:    find a product by id and update its fields
// ─────────────────────────────────────────────────────
const updateProduct = async (req, res) => {
    try {
        // findByIdAndUpdate takes three arguments:
        //
        // argument 1: req.params.id
        //   the id of the product you want to update
        //
        // argument 2: req.body
        //   the new data you are sending — example: { "price": 99.99 }
        //
        // argument 3: options object
        //   new: true           returns the UPDATED product not the old one
        //   runValidators: true checks schema rules even during update
        //                       example: price still cannot be negative
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true },
        );

        // if no product found with that id
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // send back the updated product
        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
const deleteProduct = async (req, res) => {
    try {
        // findByIdAndDelete finds the product and deletes it in one step
        // returns the deleted product so we can check if it existed
        const product = await Product.findByIdAndDelete(req.params.id);

        // if no product found with that id
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // product deleted successfully
        // we send a message because the product no longer exists to return
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
export {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
