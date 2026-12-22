import React from 'react';
import { faqs } from '../data/store';

export default function Faq() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="container">
        <span className="faq-label">방문 전 안내</span>
        <h2 id="faq-title" className="faq-headline">자주 묻는 질문</h2>
        <div className="faq-list">
          {faqs.map(({ q, a }) => (
            <div className="faq-item" key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .faq-section {
          background-color: var(--brand-section-bg);
          padding: 100px 0 110px;
          border-top: 1px solid var(--brand-section-divider);
        }
        .faq-label {
          display: inline-block;
          margin-bottom: 12px;
          color: var(--brand-card-accent);
          font-size: 13.5px;
          font-weight: 800;
          letter-spacing: 1.8px;
        }
        .faq-headline {
          margin: 0 0 48px;
          color: var(--brand-card-title);
          font-size: 46px;
          font-weight: 900;
          line-height: 1.22;
          letter-spacing: -1.2px;
          word-break: keep-all;
        }
        .faq-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0 48px;
        }
        .faq-item {
          padding: 24px 0;
          border-top: 1px solid var(--brand-card-border);
          word-break: keep-all;
        }
        .faq-item h3 {
          margin-bottom: 8px;
          color: var(--brand-card-title);
          font-size: 17.5px;
          font-weight: 800;
          line-height: 1.4;
          letter-spacing: -0.4px;
        }
        .faq-item p {
          color: var(--brand-card-body);
          font-size: 15px;
          line-height: 1.65;
          letter-spacing: -0.2px;
        }
        @media (max-width: 1024px) {
          .faq-headline { font-size: 38px; }
        }
        @media (max-width: 767px) {
          .faq-section { padding: 24px 0 40px; }
          .faq-label { font-size: 20px; font-weight: 600; letter-spacing: 0; }
          .faq-headline { margin-bottom: 20px; font-size: 28px; font-weight: 700; line-height: 1.35; letter-spacing: 0; }
          .faq-list { grid-template-columns: minmax(0, 1fr); }
          .faq-item { padding: 18px 0; }
        }
      `}</style>
    </section>
  );
}
