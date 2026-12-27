import { useEffect, useReducer } from 'react';
import { FiFileText, FiShoppingBag, FiWifi, FiWifiOff } from 'react-icons/fi';

interface State {
  online: boolean;
  next: number;
  queue: number[];
  done: number[];
}
type Action = 'sale' | 'toggle' | 'register';

const start: State = { online: false, next: 105, queue: [102, 103, 104], done: [101] };

function reduce(s: State, a: Action): State {
  if (a === 'toggle') return { ...s, online: !s.online };
  if (a === 'sale') return { ...s, next: s.next + 1, queue: [...s.queue, s.next] };
  // The oldest waiting invoice always goes first.
  const [first, ...rest] = s.queue;
  return first === undefined ? s : { ...s, queue: rest, done: [...s.done, first] };
}

function QueueDemo() {
  const [{ online, queue, done }, send] = useReducer(reduce, start);

  useEffect(() => {
    if (!online || !queue.length) return;
    const t = setTimeout(() => send('register'), 900);
    return () => clearTimeout(t);
  }, [online, queue]);

  const recent = done.slice(-4);
  const waiting = queue.slice(0, 6);
  return (
    <div className="demo reveal" data-online={online}>
      <div className="demo-bar">
        <button type="button" className="button" onClick={() => send('sale')}><FiShoppingBag aria-hidden="true" /> Make a sale</button>
        <button type="button" className="button quiet" onClick={() => send('toggle')}>
          {online ? <><FiWifiOff aria-hidden="true" /> Cut the internet</> : <><FiWifi aria-hidden="true" /> Reconnect</>}
        </button>
        <p role="status">
          {online ? 'Online. ' : 'Offline. '}
          {queue.length ? `${queue.length} waiting${online ? ', registering in order.' : ', and the shop keeps selling.'}` : 'Every sale is registered.'}
        </p>
      </div>
      <div className="line">
        <div className="stop">
          <h4>Waiting in the shop</h4>
          <ul>
            {waiting.map((n) => <li key={n}><FiFileText aria-hidden="true" /> {n}</li>)}
            {queue.length > waiting.length && <li className="extra">+{queue.length - waiting.length}</li>}
          </ul>
        </div>
        <div className="wire" aria-hidden="true"><i /></div>
        <div className="stop done">
          <h4>Registered with the Ministry</h4>
          <ul>
            {done.length > recent.length && <li className="extra">+{done.length - recent.length}</li>}
            {recent.map((n) => <li key={n}><FiFileText aria-hidden="true" /> {n}</li>)}
          </ul>
        </div>
      </div>
      <p className="stack">A simplified model with sample invoices, not the product itself.</p>
    </div>
  );
}

export default function Current() {
  return (
    <section className="current band" aria-labelledby="current-title">
      <div className="current-head">
        <div className="reveal">
          <h2 id="current-title">Now building e-Hisaab POS</h2>
          <p className="lead">
            A point of sale for Ethiopian shops, restaurants and pharmacies that must register every
            sale with the Ministry of Revenues. In development at DES PLC since December 2026.
          </p>
        </div>
        <ul className="points reveal">
          <li><strong>10 of 13</strong> required Ministry test cases completed on its official sandbox in the first two weeks, ahead of client acceptance testing</li>
          <li><strong>200+</strong> automated unit and end-to-end tests, plus a mock of the Ministry’s service for offline development</li>
        </ul>
      </div>
      <div className="current-try reveal">
        <h3>Try it: sales continue when the internet drops</h3>
        <p>
          Invoices queue and register later in their original order. An invoice whose reply is lost
          is held, so it is never submitted twice.
        </p>
      </div>
      <QueueDemo />
      <p className="stack reveal">
        Also covers split payments, VAT, credit and debit notes, cashier shift reports, inventory,
        role-based access, a tamper-evident audit log and an Amharic/English interface. React,
        TypeScript, NestJS, PostgreSQL, TypeORM and Docker, developed with Claude Code as an AI
        coding assistant.
      </p>
    </section>
  );
}
