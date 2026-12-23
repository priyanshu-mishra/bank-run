import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'bank-run';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="bank-run">
    <h1 className="sr-only">Bank run</h1>
    <Room />
  </main>,
);
