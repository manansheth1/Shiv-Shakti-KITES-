'use client';
import { useState, type FormEvent } from 'react';
import { shop, whatsappLink } from '@/lib/shop-info';

type Msg = { role: 'user' | 'assistant'; content: string };

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(e: FormEvent) {
    e.preventDefault();
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: 'user', content: q }];
    setMsgs(next); setText(''); setBusy(true);
    let reply = `Sorry, chat is not working now. Please call ${shop.phones[0]}.`;
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: next }) });
      if (res.ok) reply = (await res.json()).reply;
    } catch {}
    setMsgs([...next, { role: 'assistant', content: reply }]); setBusy(false);
  }

  return (
    <div className="chat">
      {open && (
        <div className="chat-box" role="dialog" aria-label="Shop assistant">
          <b>Shop assistant (automatic replies)</b>
          <div className="chat-log" aria-live="polite">
            <p className="bot">Namaste! Ask about timing, address or ordering. Please do not share private details.</p>
            {msgs.map((m, i) => <p key={i} className={m.role === 'user' ? 'me' : 'bot'}>{m.content}</p>)}
            {busy && <p className="bot">Typing…</p>}
          </div>
          <form onSubmit={send}><input aria-label="Your question" maxLength={500} value={text} onChange={e => setText(e.target.value)} placeholder="Type your question" /><button className="btn-primary">Send</button></form>
          <a className="text-link" href={whatsappLink('Hello Shiv Shakti Kites')} target="_blank" rel="noreferrer">Talk to the shop on WhatsApp ↗</a>
        </div>
      )}
      <button type="button" className="btn-primary" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : '💬 Ask us'}</button>
    </div>
  );
}
