import Order from '../models/order.js';


export async function createOrder(req, res) {

    //get user information

    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized: Please log in to place an order" });
    }
    const orderInfo = req.body;

    if (!orderInfo.customerName) {
        orderInfo.customerName = req.user.firstName + " " + req.user.lastName;
    }

let orderId= "cbc00001";

const lastOrder= await Order.find().sort({date:-1}).limit(1)

if(lastOrder.length > 0){
    const lastOrderId= lastOrder[0].orderId;
    const lastOrderString=lastOrderId.replace("cbc","");
    const lastOrderNumber=parseInt(lastOrderString);
    const newOrderNumber= lastOrderNumber + 1;
    const newOrderNumberString= String(newOrderNumber).padStart(5,"0");
    orderId= "cbc" + newOrderNumberString;

    ;
}
 try {
    


const newOrder = new Order({
    orderId: orderId,
    email: req.user.email,
    phone: orderInfo.phone,
    address: orderInfo.address,
    customerName: orderInfo.customerName,
    totalAmount: 0,
    items: orderInfo.items
});

   
       const createdOrder= await newOrder.save();
        res.status(201).json({ message: "Order created successfully", order: createdOrder });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }

    //add current user name if not provided
    //create order object
    //save order to database
    //return success m
    // essage or error


}