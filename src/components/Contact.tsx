import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Github, Linkedin } from 'lucide-react';
import { copyAddress } from '../data/portfolioLogic';
import { personal } from '../data/socialLinks';
import { copy, profileData as me, type LocalProps } from '../data/profile';

export function Contact({ lang }: LocalProps) {
  const t = copy[lang];
  const [result, setResult] = useState<'copied' | 'fallback' | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copyEmail() {
    clearTimeout(timer.current);
    setResult(null);
    try {
      setResult(await copyAddress(me.email, navigator.clipboard));
    } catch {
      setResult('fallback');
    }
    timer.current = window.setTimeout(() => setResult(null), 4000);
  }
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <p className="eyebrow">{t.sections.contact}</p>
            <h2 id="contact-heading">{t.invitation}</h2>
          </div>
          <div className="contact-body">
            <p>{t.contactText}</p>
            <p className="privacy">{t.privacy}</p>
            <div className="contact-row">
              <a href={'mailto:' + me.email} className="email">
                {me.email}
              </a>
              <button
                type="button"
                className="icon-button copy-email"
                aria-label={t.copy}
                title={t.copy}
                onClick={copyEmail}
              >
                {result === 'copied' ? <Check size={19} /> : <Copy size={18} />}
              </button>
            </div>
            <p role="status" className="copy-result">
              {result && t[result]}
            </p>
            <ul aria-label={t.personal} className="flex flex-wrap gap-x-7">
              {personal.map((s) => (
                <li key={s.href}>
                  <a className="line-link" href={s.href}>
                    {s.name === 'LinkedIn' ? (
                      <Linkedin size={18} aria-hidden="true" />
                    ) : (
                      <Github size={18} aria-hidden="true" />
                    )}
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
