const Razorpay = require('razorpay');

// Centralized Razorpay client — reads TEST MODE keys from env.
// Replace the values in your .env with your own Razorpay TEST key id/secret.
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

module.exports = razorpay;
