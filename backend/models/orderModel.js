const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customer: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    orderDate: { type: Date, default: Date.now },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }, // Make optional for cart orders
    quantity: { type: Number, default: 1 },
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["paypal", "card", "cash"], default: "paypal" },
    paymentStatus: { type: String, enum: ["pending", "completed", "failed", "cancelled"], default: "pending" },
    orderType: { type: String, enum: ["single", "cart"], default: "single" },
    cartItems: [{ // For cart orders
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        name: String,
        price: Number,
        quantity: Number,
        description: String,
        category: String
    }],
    paypalOrderId: { type: String }, // PayPal order ID
    paypalPaymentId: { type: String }, // PayPal payment ID
    paypalTransactionDetails: {
        status: String,
        amount: {
            currency_code: String,
            value: String
        },
        payer: {
            name: {
                given_name: String,
                surname: String
            },
            email_address: String,
            payer_id: String
        },
        create_time: Date,
        update_time: Date
    },
    transactionStatus: { type: String, 
        enum: ["Success", "Fail", "Pending"], default: "Pending" },
});

module.exports = mongoose.model("Order", orderSchema);