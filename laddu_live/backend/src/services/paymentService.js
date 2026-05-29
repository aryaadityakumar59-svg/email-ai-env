import crypto from 'crypto';
import Razorpay from 'razorpay';
import { env } from '../config/env.js';
import { Payment } from '../models/Payment.js';
import { creditCoins } from './walletService.js';
import { ApiError } from '../utils/errors.js';

export const COIN_PACKAGES = [
  { id: 'coins_99', coins: 1000, amountPaise: 9900 },
  { id: 'coins_249', coins: 2800, amountPaise: 24900 },
  { id: 'coins_499', coins: 6000, amountPaise: 49900 },
  { id: 'coins_999', coins: 13000, amountPaise: 99900 }
];

function razorpayClient() {
  return new Razorpay({ key_id: env.razorpay.keyId, key_secret: env.razorpay.keySecret });
}

export async function createCoinOrder(userId, packageId) {
  const pack = COIN_PACKAGES.find((item) => item.id === packageId);
  if (!pack) throw new ApiError(400, 'Unknown coin package');
  const order = await razorpayClient().orders.create({ amount: pack.amountPaise, currency: 'INR', receipt: `${userId}:${Date.now()}` });
  await Payment.create({ userId, packageId, coins: pack.coins, amountPaise: pack.amountPaise, razorpayOrderId: order.id });
  return { orderId: order.id, keyId: env.razorpay.keyId, amountPaise: pack.amountPaise, currency: 'INR', coins: pack.coins };
}

export function verifyRazorpaySignature({ orderId, paymentId, signature }) {
  const expected = crypto.createHmac('sha256', env.razorpay.keySecret).update(`${orderId}|${paymentId}`).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export async function verifyCoinPayment({ userId, orderId, paymentId, signature }) {
  if (!verifyRazorpaySignature({ orderId, paymentId, signature })) throw new ApiError(400, 'Invalid Razorpay signature');
  const payment = await Payment.findOne({ razorpayOrderId: orderId, userId });
  if (!payment) throw new ApiError(404, 'Payment not found');
  if (payment.status === 'paid') return payment;
  payment.razorpayPaymentId = paymentId;
  payment.status = 'paid';
  payment.signatureVerified = true;
  await payment.save();
  await creditCoins({ userId, amount: payment.coins, type: 'purchase', referenceId: paymentId, metadata: { orderId } });
  return payment;
}
