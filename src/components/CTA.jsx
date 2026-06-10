import { useState } from 'react';
import { Check } from 'lucide-react';

export default function CTA() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim()) setSent(true);
  }

  return (
    <section className="bg-mist cta" id="cta">
      <div className="wrap">
        <p className="eyebrow">Book a walkthrough</p>
        <h2>See roqan answer your clinic&rsquo;s messages.</h2>
        <p style={{ fontSize: '18px', maxWidth: '520px' }}>
          A 20-minute walkthrough, tailored to your clinic. We reply within one business day.
        </p>
        {sent ? (
          <div className="confirm">
            <Check size={16} strokeWidth={2} />
            Thank you — we&rsquo;ll be in touch shortly.
          </div>
        ) : (
          <form className="cta-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="btn btn-primary" type="submit">Request</button>
          </form>
        )}
      </div>
    </section>
  );
}
