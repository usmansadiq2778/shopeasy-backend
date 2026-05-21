import mongoose from 'mongoose';
// Schema defines the shape and rules of your data
// Every product saved to MongoDB must follow these rules
const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Product name is required'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative'],
        },
        category: {
            type: String,
            required: [true, 'Category is required'],
            trim: true,
        },
        brand: {
            type: String,
            required: [true, 'Brand is required'],
            trim: true,
        },
    },

    // timestamps automatically adds two fields to every product:
    // createdAt — the date and time product was created
    // updatedAt — the date and time product was last changed

    {
        timestamps: true,
    },
);
const Product = mongoose.model('Product', productSchema);
export default Product;
