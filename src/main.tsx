import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'bank-run';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="bank-run">
    <h1 className="sr-only">Bank run: One bank fails and the rest start to wobble. You can only save a few.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/bank-run">Code</a></nav>
    <Room />
  </main>,
);
