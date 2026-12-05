import {NextResponse} from 'next/server';
// Deliberately disabled until a trusted, live Firestore catalogue and server-side
// cart/stock validation are implemented. Never accept a payable total from the browser.
export async function POST(){
  return NextResponse.json({error:'Checkout is disabled in this demo build. Live order creation requires a verified catalogue, stock reservation and server-calculated total.'},{status:503});
}
