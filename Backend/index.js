import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

import productRouter from './routes/productRoute.js';
import userRouter from './routes/userRouter.js';
import orderRouter from './routes/orderRoute.js';


const app = express();

app.use(bodyParser.json());

app.use(
    (req, res, next) => {
        const tokenString = req.header("Authorization");
        
        if (tokenString != null) {
            const token = tokenString.replace("Bearer ", "");
            
            jwt.verify(token, "your_jwt_secret", (err, decoded) => {
                if (decoded != null) {
                    req.user = decoded;
                    next();
                }else{
                    return res.status(401).json({ message: "invalid token" });}
                    
                })
        }else{
            next();
        }

    }
);

mongoose.connect("mongodb+srv://Admin:1234@cluster0.o539p9e.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0").then(()=> console.log("DB Connected")).catch((err)=> console.log("DB Connection Error: ", err));

//test committed

app.use('/products', productRouter);
app.use('/users', userRouter);
app.use('/orders', orderRouter);


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});