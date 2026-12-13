import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Send, X } from 'lucide-react';
import { contactContent, siteInfo } from '../data/site.js';

const emptyForm = { name: '', email: '', message: '' };

const RequestModal = ({ open, onClose, stopScroll, startScroll }) => {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ kind: 'idle', message: '' });
  const firstFieldRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) {
      startScroll?.('inquiry');
      previousFocusRef.current?.focus?.();
      return undefined;
    }
    previousFocusRef.current = document.activeElement;
    stopScroll?.('inquiry');
    window.setTimeout(() => firstFieldRef.current?.focus(), 30);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const focusable = [...document.querySelectorAll('.request-modal button:not([disabled]), .request-modal input:not([disabled]), .request-modal textarea:not([disabled]), .request-modal a[href]')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open, startScroll, stopScroll]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.kind === 'loading') return;
    setStatus({ kind: 'loading', message: 'Sending…' });
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) throw new Error('The contact service did not accept this message.');
      setForm(emptyForm);
      setStatus({ kind: 'success', message: 'Request received. The contact service accepted your message.' });
    } catch {
      setStatus({ kind: 'error', message: `This message was not sent. Email ${siteInfo.contactEmail} instead.` });
    }
  };

  if (!open) return null;

  return (
    <div className="request-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="request-modal" role="dialog" aria-modal="true" aria-labelledby="request-modal-title">
        <button className="request-close" type="button" onClick={onClose} aria-label="Close inquiry form"><X size={19} /></button>
        <div className="request-modal-copy">
          <span className="request-eyebrow">Contact the team</span>
          <h2 id="request-modal-title">Start a conversation.</h2>
          <p>Questions about projects, recruitment, or support? Send a note to the team.</p>
          <a href={`mailto:${siteInfo.contactEmail}`} className="request-email">{siteInfo.contactEmail}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <form className="request-form" onSubmit={handleSubmit}>
          {contactContent.fields.map((field, index) => (
            <div className="request-field" key={field.name}>
              <label htmlFor={`request-${field.name}`}>{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea id={`request-${field.name}`} name={field.name} rows="4" value={form[field.name]} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))} required maxLength={field.maxLength} />
              ) : (
                <input ref={index === 0 ? firstFieldRef : undefined} id={`request-${field.name}`} name={field.name} type={field.type || 'text'} autoComplete={field.autoComplete} value={form[field.name]} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))} required maxLength={field.maxLength} />
              )}
            </div>
          ))}
          <div className="request-submit-row">
            <button className="pill-button pill-button-dark" type="submit" disabled={status.kind === 'loading'}>
              {status.kind === 'loading' ? 'Sending…' : 'Send message'}<Send size={15} aria-hidden="true" />
            </button>
            <p className={`request-status status-${status.kind}`} role="status" aria-live="polite">{status.message}</p>
          </div>
        </form>
      </section>
    </div>
  );
};

export default RequestModal;
