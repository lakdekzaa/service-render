require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); 

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('connected');
})
.catch((err) => {
    console.error('Error not connected', err);
});

const productSchema = new mongoose.Schema({
    
     productId: {
        type: String,
        unique: true,
        default: () => {
            return 'PROD-' + Date.now(); 
        }
    },
    name: {
        type: String,
        required: true   
    },
    price: {
        type: Number,
        required: true   
    },
    des: String
});

const Product = mongoose.model('Product', productSchema);

app.get('/', (req,res)=> {
    res.send('welcome to lakdekza API Server running')
})

app.post('/product', async (req, res) => {
    try {
        const newProduct = new Product(req.body); 
        const saveProduct = await newProduct.save();
        res.status(201).json(saveProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get('/products', async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on localhost:${PORT}`);
});