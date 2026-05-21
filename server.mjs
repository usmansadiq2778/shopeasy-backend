import express from 'express';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import dotenv from 'dotenv';
dotenv.config();
connectDB();
const app = express();
app.use(express.json());

app.use('/api/products', productRoutes);
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`server is runnung port : ${PORT}`);
});
console.log('Start');

setTimeout(() => {
    console.log('Timer Done');
}, 3000);

console.log('End');
