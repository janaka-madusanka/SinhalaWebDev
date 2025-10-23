import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true }, 
    customerName: { type: String, required: true },
    items: [
      {
        productId: String ,
        quantity: Number
      }
    ],
    totalAmount: { type: Number, default: 0 },
    date: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
