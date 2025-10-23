
import Product from '../models/Product.js';
import { isAdmin } from './userController.js';

// Create a new product

export async function createProduct(req, res) {
    try {
        if (!isAdmin(req)) {
            return res.status(403).json({ message: "Forbidden: Only admins can create products" });
        }else{

        const newProduct = new Product(req.body);
        await newProduct.save();

        res.status(201).json({ message: "Product created successfully" });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


// Get all products
export async function getAllProducts(req, res) {
    try {
        if (isAdmin(req)) {
            const products = await Product.find();
            res.json(products);
        } else {
            const products = await Product.find({ isAvailable: true });
            res.json(products);
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//product delete
export async function deleteProduct(req, res) {
    try {
        if (!isAdmin(req)) {
            return res.status(403).json({ message: "Forbidden: Only admins can delete products" });
        }

        const { id } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        // ✅ Return success message
        res.status(200).json({ message: "Product deleted successfully", product: deletedProduct });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Update a product
export async function updateProduct(req, res) {
    try {
        if (!isAdmin(req)) {
            return res.status(403).json({ message: "Forbidden: Only admins can update products" });
        }

        const { id } = req.params;
        const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//get product by id

export async function getProductById(req, res) {
    const { id } = req.params;
    try {
        const product =  await Product.findById(id);
        if (!product) {
         res.status(404).json({ message: "Product not found" });
         return;
        }

        if (product.isAvailable){
            res.status(200).json(product);
        } else {
            if (!isAdmin(req)) {
                return res.status(403).json({ message: "product not available now" });
            }else{
                res.status(200).json(product);
            }
        }
        

        
    }catch (err) {
        res.status(500).json({ error: err.message });
    }
}
 
