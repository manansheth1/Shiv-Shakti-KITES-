import { NextResponse } from 'next/server';
import { basicReply, systemPrompt } from '@/lib/assistant';

type Msg = { role: 'user' | 'assistant'; content: string };

// Simple limit per visitor. Also set a monthly spend limit in your AI account.
const hits = new Map<string, { n: number; start: number }>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const h = hits.get(ip);
  if (!h || now - h.start > 600_000) { hits.set(ip, { n: 1, start: now }); return false; }
  return ++h.n > 20;
}

export async function POST(req: Request) {
  let messages: Msg[];
  try {
    const body = await req.json();
    messages = (body.messages as Msg[]).slice(-7).filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .map(m => ({ role: m.role, content: m.content.slice(0, 500) }));
    while (messages.length && messages[0].role !== 'user') messages.shift();
  } catch { return NextResponse.json({ error: 'Bad request' }, { status: 400 }); }
  const last = messages[messages.length - 1];
  if (!last || last.role !== 'user' || !last.content.trim()) return NextResponse.json({ error: 'Bad request' }, { status: 400 });

  const key = process.env.ANTHROPIC_API_KEY;
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
  if (key && !limited(ip)) {
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model: process.env.CHAT_MODEL || 'claude-haiku-5-5', max_tokens: 1000, system: systemPrompt, messages }),
        signal: AbortSignal.timeout(20000),
      });
      if (res.ok) {
        const data = await res.json();
        const reply = (data.content as { type: string; text?: string }[]).filter(c => c.type === 'text').map(c => c.text).join('').trim();
        if (reply) return NextResponse.json({ reply });
      } else console.error('Chat AI error', res.status);
    } catch (e) { console.error('Chat AI error', e); }
  }
  return NextResponse.json({ reply: basicReply(last.content) });
}
