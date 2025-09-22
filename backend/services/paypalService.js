const paypal = require('@paypal/checkout-server-sdk');
const { client } = require('../config/paypalConfig');

class PayPalService {
    /**
     * Create PayPal order
     */
    static async createOrder(orderData) {
        const request = new paypal.orders.OrdersCreateRequest();
        request.prefer("return=representation");
        request.requestBody({
            intent: 'CAPTURE',
            application_context: {
                return_url: process.env.PAYPAL_RETURN_URL || 'http://localhost:3000/success',
                cancel_url: process.env.PAYPAL_CANCEL_URL || 'http://localhost:3000/cancel',
                brand_name: 'Your Store Name',
                locale: 'en-US',
                landing_page: 'BILLING',
                shipping_preference: 'NO_SHIPPING',
                user_action: 'PAY_NOW'
            },
            purchase_units: [{
                reference_id: orderData.reference_id,
                description: orderData.description,
                amount: {
                    currency_code: 'USD',
                    value: orderData.amount.toString()
                }
            }]
        });

        try {
            const order = await client().execute(request);
            return {
                success: true,
                order: order.result
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Capture PayPal payment
     */
    static async capturePayment(orderId) {
        const request = new paypal.orders.OrdersCaptureRequest(orderId);
        request.requestBody({});

        try {
            const capture = await client().execute(request);
            return {
                success: true,
                capture: capture.result
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Get order details
     */
    static async getOrderDetails(orderId) {
        const request = new paypal.orders.OrdersGetRequest(orderId);

        try {
            const order = await client().execute(request);
            return {
                success: true,
                order: order.result
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }
}

module.exports = PayPalService;
