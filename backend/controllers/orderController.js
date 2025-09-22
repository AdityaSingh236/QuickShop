const Order = require('../models/orderModel');
const PayPalService = require('../services/paypalService');
const Product = require('../models/productModel');

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('customer', 'name email') // Populate customer with name and email fields
      .populate('product', 'name price description category stockQuantity'); // Populate product with relevant fields
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error });
  }
}

exports.createOrder = async (req, res) => {
  try {
    console.log('Received order request:', req.body);
    const { customer, product, quantity = 1, paymentMethod = 'paypal', customAmount, cartItems, totalAmount, isCartOrder, description } = req.body;

    let orderTotalAmount;
    let orderDescription;

    if (isCartOrder) {
      console.log('Processing cart order with items:', cartItems);
      // Handle cart order with multiple items
      orderTotalAmount = totalAmount;
      orderDescription = description || 'Cart Checkout - Multiple Items';
      
      // Create order without specific product (cart order)
      const newOrder = new Order({
        customer,
        totalAmount: orderTotalAmount,
        paymentMethod,
        paymentStatus: 'pending',
        orderType: 'cart',
        cartItems: cartItems // Store cart items in order
      });
      
      await newOrder.save();
      console.log('Cart order saved:', newOrder._id);

      // If payment method is PayPal, create PayPal order
      if (paymentMethod === 'paypal') {
        const paypalOrderData = {
          reference_id: newOrder._id.toString(),
          description: orderDescription,
          amount: orderTotalAmount
        };

        const paypalResult = await PayPalService.createOrder(paypalOrderData);
        
        if (paypalResult.success) {
          // Update order with PayPal order ID
          newOrder.paypalOrderId = paypalResult.order.id;
          await newOrder.save();

          res.status(201).json({
            success: true,
            order: newOrder,
            paypalOrderId: paypalResult.order.id,
            approvalUrl: paypalResult.order.links.find(link => link.rel === 'approve').href
          });
        } else {
          // If PayPal order creation fails, update order status
          console.log('PayPal order creation failed:', paypalResult.error);
          newOrder.paymentStatus = 'failed';
          newOrder.transactionStatus = 'Fail';
          await newOrder.save();
          
          res.status(400).json({ 
            message: 'Error creating PayPal order', 
            error: paypalResult.error 
          });
        }
      } else {
        res.status(201).json({ order: newOrder });
      }
    } else {
      // Handle single product order (existing logic)
      // Get product details to calculate total
      const productDetails = await Product.findById(product);
      if (!productDetails) {
        return res.status(404).json({ message: 'Product not found' });
      }

      // Use custom amount if provided, otherwise calculate from product price
      orderTotalAmount = customAmount || (productDetails.price * quantity);
      orderDescription = `Order for ${productDetails.name}`;

      // Create order in database first
      const newOrder = new Order({
        customer,
        product,
        quantity,
        totalAmount: orderTotalAmount,
        paymentMethod,
        paymentStatus: 'pending'
      });
      
      await newOrder.save();

      // If payment method is PayPal, create PayPal order
      if (paymentMethod === 'paypal') {
        const paypalOrderData = {
          reference_id: newOrder._id.toString(),
          description: orderDescription,
          amount: orderTotalAmount
        };

        const paypalResult = await PayPalService.createOrder(paypalOrderData);
        
        if (paypalResult.success) {
          // Update order with PayPal order ID
          newOrder.paypalOrderId = paypalResult.order.id;
          await newOrder.save();

          // Populate the order with customer and product details
          const populatedOrder = await Order.findById(newOrder._id)
            .populate('customer', 'name email')
            .populate('product', 'name price description category stockQuantity');

          res.status(201).json({
            success: true,
            order: populatedOrder,
            paypalOrderId: paypalResult.order.id,
            approvalUrl: paypalResult.order.links.find(link => link.rel === 'approve').href
          });
        } else {
          // If PayPal order creation fails, update order status
          newOrder.paymentStatus = 'failed';
          newOrder.transactionStatus = 'Fail';
          await newOrder.save();
          
          res.status(400).json({ 
            message: 'Error creating PayPal order', 
            error: paypalResult.error 
          });
        }
      } else {
        // For non-PayPal payments, just return the order
        const populatedOrder = await Order.findById(newOrder._id)
          .populate('customer', 'name email')
          .populate('product', 'name price description category stockQuantity');
        
        res.status(201).json({ order: populatedOrder });
      }
    }
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(400).json({ message: 'Error creating order', error: error.message });
  }
}

exports.updateOrder = async (req, res) => {
  try {
    const updatedorder = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('customer', 'name email') // Populate customer with name and email fields
      .populate('product', 'name price description category stockQuantity'); // Populate product with relevant fields
    if (!updatedorder) {  
      return res.status(404).json({ message: 'order not found' });
    }
    res.status(200).json(updatedorder);
  } catch (error) {
    res.status(400).json({ message: 'Error updating order', error });
  }
}   

exports.deleteOrder = async (req, res) => {
  try {
    const deletedorder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedorder) {
      return res.status(404).json({ message: 'order not found' });
    }
    res.status(200).json({ message: 'order deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting order', error });
  }
}   

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name email') // Populate customer with name and email fields
      .populate('product', 'name price description category stockQuantity'); // Populate product with relevant fields
    if (!order) {
      return res.status(404).json({ message: 'order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching order', error });
  }
}

// Capture PayPal payment after user approval
exports.capturePayPalPayment = async (req, res) => {
  try {
    const { orderId, paypalOrderId } = req.body;

    // Find the order in database
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Capture the PayPal payment
    const captureResult = await PayPalService.capturePayment(paypalOrderId);

    if (captureResult.success) {
      const capture = captureResult.capture;
      
      // Update order with payment details
      order.paymentStatus = 'completed';
      order.transactionStatus = 'Success';
      order.paypalPaymentId = capture.purchase_units[0].payments.captures[0].id;
      order.paypalTransactionDetails = {
        status: capture.status,
        amount: capture.purchase_units[0].amount,
        payer: capture.payer,
        create_time: capture.create_time,
        update_time: capture.update_time
      };
      
      await order.save();

      // Populate and return updated order
      const populatedOrder = await Order.findById(order._id)
        .populate('customer', 'name email')
        .populate('product', 'name price description category stockQuantity');

      res.status(200).json({
        message: 'Payment captured successfully',
        order: populatedOrder
      });
    } else {
      // Payment capture failed
      order.paymentStatus = 'failed';
      order.transactionStatus = 'Fail';
      await order.save();

      res.status(400).json({
        message: 'Payment capture failed',
        error: captureResult.error
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error capturing payment', error: error.message });
  }
}

// Cancel PayPal payment
exports.cancelPayPalPayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Update order status to cancelled
    order.paymentStatus = 'cancelled';
    order.transactionStatus = 'Fail';
    await order.save();

    res.status(200).json({
      message: 'Payment cancelled',
      orderId: order._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Error cancelling payment', error: error.message });
  }
}