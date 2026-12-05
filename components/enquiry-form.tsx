'use client';
import { useState, type FormEvent } from 'react';
import { whatsappLink } from '@/lib/shop-info';

export function EnquiryForm() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  function submit(e: FormEvent) {
    e.preventDefault();
    window.location.href = whatsappLink(`Hello Shiv Shakti Kites, my name is ${name}.\n${message}`);
  }
  return (
    <form className="form-card narrow" onSubmit={submit}>
      <label>Your name<input required value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Your message<textarea required rows={4} value={message} onChange={e => setMessage(e.target.value)} /></label>
      <button className="btn-primary full">Continue to WhatsApp</button>
      <small className="muted">Press send in WhatsApp to deliver your message.</small>
    </form>
  );
}
