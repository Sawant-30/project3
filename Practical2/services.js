const eventBroker = require('./event_broker');
function InventoryService() {
    eventBroker.on('Payment_Received', (order) => {
        // Simulate database transaction to reduce stock
        console.log(`[📦 INVENTORY] Processing order #${order.orderId}.`);
        console.log(`[📦 INVENTORY] Reducing stock for item ${order.itemSku} by ${order.quantity}.`);
        console.log(`[📦 INVENTORY] Stock update successful.`);
        
        // After reducing stock, the Inventory Service can emit a new event 
        // for other services to use, like 'Stock_Reduced'.
    });
    console.log('[✅ Inventory Service] Ready to consume Payment_Received events.');
}
function FulfillmentService() {
    eventBroker.on('Payment_Received', (order) => {
        // Simulate complex fulfillment logic
        console.log(`[🚚 FULFILLMENT] Processing order #${order.orderId}.`);
        const trackingId = Math.random().toString(36).substring(2, 10).toUpperCase();
        console.log(`[🚚 FULFILLMENT] Shipping label generated. Tracking ID: ${trackingId}`);
        console.log(`[🚚 FULFILLMENT] Handing over order to carrier.`);
    });
    console.log('[✅ Fulfillment Service] Ready to consume Payment_Received events.');
}
function EmailService() {
    eventBroker.on('Payment_Received', (order) => {
        // Simulate sending a transactional email
        console.log(`[📧 EMAIL] Sending confirmation email for order #${order.orderId}.`);
        console.log(`[📧 EMAIL] Confirmation sent to ${order.customerEmail} with total: $${order.amount.toFixed(2)}.`);
    });
    console.log('[✅ Email Service] Ready to consume Payment_Received events.');
}

// Initialize all services to register their listeners
exports.initServices = () => {
    InventoryService();
    FulfillmentService();
    EmailService();
    console.log('---');
};