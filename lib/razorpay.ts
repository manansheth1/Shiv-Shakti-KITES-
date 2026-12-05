import crypto from 'node:crypto';
export function verifyRazorpaySignature(orderId:string,paymentId:string,signature:string){
 const secret=process.env.RAZORPAY_KEY_SECRET;
 if(!secret) return false;
 const expected=crypto.createHmac('sha256',secret).update(`${orderId}|${paymentId}`).digest('hex');
 const a=Buffer.from(expected); const b=Buffer.from(signature);
 return a.length===b.length && crypto.timingSafeEqual(a,b);
}
