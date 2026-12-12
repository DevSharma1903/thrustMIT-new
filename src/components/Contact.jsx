import { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { contactContent, siteInfo } from '../data/site.js';
import Reveal from './Reveal.jsx';

const emptyForm = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ kind: 'idle', message: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.kind === 'loading') return;
      setStatus({ kind: 'loading', message: contactContent.loadingMessage });

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) throw new Error('The contact service did not accept the message.');

      setForm(emptyForm);
      setStatus({ kind: 'success', message: contactContent.successMessage });
    } catch {
      setStatus({ kind: 'error', message: `${contactContent.failureSuffix} ${siteInfo.contactEmail}.` });
    }
  };

  return (
    <section id="contact" className="contact-section section-frame" aria-labelledby="contact-title">
      <div className="contact-copy">
        <span className="section-index">{contactContent.index}</span>
        <Reveal variant="line"><h2 id="contact-title">{contactContent.title}</h2></Reveal>
        <p>{contactContent.description}</p>
        <a className="contact-email" href={`mailto:${siteInfo.contactEmail}`}><span>{siteInfo.contactEmail}</span><ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
      <Reveal as="form" className="contact-form" onSubmit={handleSubmit}>
        {contactContent.fields.map((field) => (
          <div className="form-field" key={field.name}>
            <label htmlFor={`contact-${field.name}`}>{field.label}</label>
            {field.type === 'textarea' ? (
              <textarea id={`contact-${field.name}`} name={field.name} rows="4" value={form[field.name]} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} required maxLength={field.maxLength} />
            ) : (
              <input id={`contact-${field.name}`} name={field.name} type={field.type || 'text'} autoComplete={field.autoComplete} value={form[field.name]} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} required maxLength={field.maxLength} />
            )}
          </div>
        ))}
        <div className="contact-form-footer">
          <button className="button-primary" type="submit" disabled={status.kind === 'loading'}>
            {status.kind === 'loading' ? contactContent.sendingLabel : contactContent.submitLabel}<Send size={15} aria-hidden="true" />
          </button>
          <span className={`form-status status-${status.kind}`} role="status" aria-live="polite">{status.message}</span>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
