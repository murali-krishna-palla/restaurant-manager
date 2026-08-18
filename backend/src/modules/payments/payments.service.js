const crypto = require('crypto');
const { Bill, Payment, Order } = require('../../models');
const razorpay = require('./razorpay.client');
const ApiError = require('../../utils/ApiError');

exports.payCash = async ({ billId, receivedBy }) => {
  const bill = await Bill.findByPk(billId);
  if (!bill) throw new ApiError(404, 'Bill not found');
  if (bill.status === 'PAID') throw new ApiError(400, 'Bill is already paid');

  const payment = await Payment.create({
    bill_id: bill.id,
    amount: bill.total,
    payment_method: 'CASH',
    payment_status: 'PAID',
    paid_at: new Date(),
    received_by: receivedBy,
  });

  await bill.update({ status: 'PAID' });
  await Order.update({ status: 'COMPLETED' }, { where: { id: bill.order_id } });

  return payment;
};

exports.createRazorpayOrder = async (billId) => {
  const bill = await Bill.findByPk(billId);
  if (!bill) throw new ApiError(404, 'Bill not found');
  if (bill.status === 'PAID') throw new ApiError(400, 'Bill is already paid');

  // Razorpay expects amount in the smallest currency unit (paise for INR)
  const razorpayOrder = await razorpay.orders.create({
    amount: Math.round(Number(bill.total) * 100),
    currency: 'INR',
    receipt: bill.bill_number,
    notes: { bill_id: bill.id },
  });

  const payment = await Payment.create({
    bill_id: bill.id,
    amount: bill.total,
    payment_method: 'RAZORPAY',
    payment_status: 'PENDING',
    razorpay_order_id: razorpayOrder.id,
  });

  return { razorpayOrder, paymentId: payment.id, keyId: process.env.RAZORPAY_KEY_ID };
};

exports.verifyRazorpayPayment = async ({
  paymentId,
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
  receivedBy,
}) => {
  const payment = await Payment.findByPk(paymentId);
  if (!payment) throw new ApiError(404, 'Payment record not found');

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSignature !== razorpay_signature) {
    await payment.update({ payment_status: 'FAILED' });
    throw new ApiError(400, 'Payment signature verification failed');
  }

  await payment.update({
    payment_status: 'PAID',
    razorpay_payment_id,
    razorpay_signature,
    transaction_id: razorpay_payment_id,
    paid_at: new Date(),
    received_by: receivedBy,
  });

  const bill = await Bill.findByPk(payment.bill_id);
  await bill.update({ status: 'PAID' });
  await Order.update({ status: 'COMPLETED' }, { where: { id: bill.order_id } });

  return payment;
};

exports.history = () => Payment.findAll({ include: [Bill], order: [['created_at', 'DESC']] });
