/**
 * Main E-commerce Application Entry Point.
 * 1. Initializes all consumer services.
 * 2. Simulates the Checkout Service EMITTING the event.
 */

// Import the shared event broker and the services initialization function
const eventBroker = require('./event_broker');
const { initServices } = require('./services');

// --------------------------------------------------------
// CHECKOUT SERVICE: The Event Producer
// --------------------------------------------------------
function CheckoutService(orderData) {
    console.log(`[💳 CHECKOUT] Transaction initiated for $${orderData.amount.toFixed(2)}.`);
    
    // Simulate payment gateway processing time
    setTimeout(() => {
        console.log(`[💳 CHECKOUT] Payment successfully processed for order #${orderData.orderId}.`);
        
        // CRITICAL STEP: EMIT THE EVENT
        // This single line triggers all listening services (Inventory, Fulfillment, Email) 
        // simultaneously and asynchronously.
        eventBroker.emit('Payment_Received', orderData);
        
        console.log(`\n[✅ CHECKOUT] Event emitted. Checkout process complete. Application continues running.`);
    }, 1000); // Wait 1 second to simulate payment processing
}

// --- Application Flow ---

// 1. Define sample data (the payload carried by the event)
const sampleOrder = {
    orderId: 98765,
    customerEmail: 'alice@example.com',
    itemSku: 'WRL-HEAD-450',
    quantity: 1,
    amount: 199.99
};

// 2. Start all event-consuming services (registers their listeners)
initServices();

// 3. Run the Checkout Service, which will emit the event asynchronously
CheckoutService(sampleOrder);
