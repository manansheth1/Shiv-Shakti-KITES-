import { shop } from '@/lib/shop-info';
import { products } from '@/lib/products';

export const systemPrompt = `You are the online AI assistant of ${shop.name}, a kite shop in ${shop.city}.
Reply briefly in the customer's language (English, Hindi or Gujarati), in plain text.
Facts: Address: ${shop.address}. Phone: ${shop.phones.join(', ')}. WhatsApp: ${shop.phones[0]}. Email: ${shop.email}. ${shop.hours}. Online orders can be sent 24x7 and are confirmed on WhatsApp.
Delivery across India, subject to availability. There is no online payment on the website.
Sample catalogue categories (not confirmed stock): ${[...new Set(products.map(p => p.category))].join(', ')}.
To order: add to cart, then send the list on WhatsApp.
Never invent prices, stock, delivery time, delivery charge, discounts, or return and refund rules. For those, ask the customer to message the shop on WhatsApp.
You cannot place or change orders. Do not help with Chinese, nylon or glass-coated manja. Only answer questions about the shop and kite flying.`;

// Used when no AI key is set, or the AI service is not available.
export function basicReply(q: string): string {
  const t = q.toLowerCase();
  const has = (...w: string[]) => w.some(x => t.includes(x));
  if (has('manja', 'chinese', 'માંજા', 'मांझा')) return 'Please use safe cotton thread only if permitted locally. Do not use Chinese, nylon or glass-coated manja.';
  if (has('deliver', 'courier', 'shipping', 'return', 'refund')) return `We deliver across India, subject to availability. Please confirm charges, time and return terms on WhatsApp: ${shop.phones[0]}.`;
  if (has('open', 'time', 'timing', 'hour', 'સમય', 'समय')) return `${shop.hours}. ${shop.onlineOrders}.`;
  if (has('address', 'where', 'location', 'ક્યાં', 'कहाँ', 'पता')) return shop.address;
  if (has('price', 'rate', 'cost', 'stock', 'ભાવ', 'कीमत', 'दाम')) return `Please ask for today's price and stock on WhatsApp: ${shop.phones[0]}.`;
  if (has('order', 'buy', 'cart')) return 'Add products to your cart, open the cart and send the list on WhatsApp. We confirm price and stock there.';
  return `For this question please contact us on WhatsApp or call ${shop.phones[0]}.`;
}
