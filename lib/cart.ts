export type CartItem = { id: string; qty: number };

export function readCart(): CartItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem('ssk-cart') || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter((x): x is CartItem => Boolean(x) && typeof x.id === 'string' && Number.isInteger(x.qty) && x.qty > 0);
  } catch {
    return [];
  }
}

export function writeCart(cart: CartItem[]) {
  try { localStorage.setItem('ssk-cart', JSON.stringify(cart)); } catch {}
  window.dispatchEvent(new Event('ssk-cart-change'));
}

export function addToCart(id: string) {
  const cart = readCart();
  const item = cart.find(x => x.id === id);
  if (item) item.qty++; else cart.push({ id, qty: 1 });
  writeCart(cart);
}
