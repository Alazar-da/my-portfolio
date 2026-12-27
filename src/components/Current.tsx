import { useEffect, useReducer } from 'react';

interface State {
  online: boolean;
  next: number;
  invoices: { n: number; done: boolean }[];
}
type Action = 'sale' | 'toggle' | 'register';

const start: State = {
  online: false,
  next: 105,
  invoices: [
    { n: 101, done: true },
    { n: 102, done: false },
    { n: 103, done: false },
    { n: 104, done: false },
  ],
};

function reduce(s: State, a: Action): State {
  if (a === 'toggle') return { ...s, online: !s.online };
  if (a === 'sale')
    return { ...s, next: s.next + 1, invoices: [...s.invoices, { n: s.next, done: false }] };
  const i = s.invoices.findIndex((v) => !v.done);
  return { ...s, invoices: s.invoices.map((v, j) => (j === i ? { ...v, done: true } : v)) };
}

function QueueDemo() {
  const [{ online, invoices }, send] = useReducer(reduce, start);
  const waiting = invoices.filter((v) => !v.done).length;

  // The oldest waiting invoice always goes first.
  useEffect(() => {
    if (!online || !waiting) return;
    const t = setTimeout(() => send('register'), 800);
    return () => clearTimeout(t);
  }, [online, waiting]);

  // Drop the oldest registered rows first; a waiting invoice never disappears.
  const shown = invoices.filter((v, i) => !v.done || i >= invoices.length - 5);

  return (
    <div className="demo">
      <div className="demo-bar">
        <button type="button" className="button" onClick={() => send('sale')}>Make a sale</button>
        <button type="button" className="button quiet" onClick={() => send('toggle')}>
          {online ? 'Cut the internet' : 'Reconnect'}
        </button>
      </div>
      <p className="demo-status" role="status">
        {online ? 'Online' : 'Offline'}.{' '}
        {waiting
          ? `${waiting} ${waiting === 1 ? 'invoice' : 'invoices'} ${online ? 'registering in order' : 'waiting, and the shop keeps selling'}.`
          : 'Every sale is registered.'}
      </p>
      <ol className="invoices">
        {shown.map((v) => (
          <li key={v.n} className={v.done ? 'done' : ''}>
            <span>Invoice {v.n}</span>
            <span>{v.done ? 'Registered' : 'Waiting'}</span>
          </li>
        ))}
      </ol>
      <p className="note">A simplified model with sample invoices, not the product itself.</p>
    </div>
  );
}

export default function Current() {
  return (
    <section className="current band" aria-labelledby="current-title">
      <div>
        <h2 id="current-title">Now building: e-Hisaab POS</h2>
        <p className="lead">
          A point of sale for Ethiopian shops, restaurants and pharmacies that must register every
          sale with the Ministry of Revenues. In development at DES PLC since December 2026.
        </p>
        <ul className="points">
          <li>
            <strong>10 of 13</strong>
            <span>required Ministry test cases completed on its official sandbox in the first two weeks, ahead of client acceptance testing</span>
          </li>
          <li>
            <strong>200+</strong>
            <span>automated unit and end-to-end tests, plus a mock of the Ministry’s service for offline development</span>
          </li>
        </ul>
        <p>
          It covers split payments, VAT, credit and debit notes, cashier shift reports, inventory,
          role-based access, a tamper-evident audit log and an Amharic/English interface.
        </p>
        <p className="stack">
          React, TypeScript, NestJS, PostgreSQL, TypeORM, Docker. Developed with Claude Code as an
          AI coding assistant.
        </p>
      </div>
      <div>
        <h3>What happens when the internet drops</h3>
        <p>
          Sales continue. Invoices queue and register later in their original order, and an invoice
          whose reply is lost is held so it is never submitted twice.
        </p>
        <QueueDemo />
      </div>
    </section>
  );
}
