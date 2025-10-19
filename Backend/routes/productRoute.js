import express from 'express';
import { createProduct, deleteProduct, getAllProducts } from '../controllers/productController.js';

const productRouter = express.Router();

productRouter.post('/', createProduct);
productRouter.get('/', getAllProducts);
productRouter.delete('/:id', deleteProduct);

export default productRouter;
