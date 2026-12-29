'use client';
import { useState } from 'react';

function Demo({
  children,
  result,
  reset,
}: {
  children: React.ReactNode;
  result: string;
  reset: () => void;
}) {
  return (
    <div className="stage">
      <div className="spread">
        Illustrative demo · Sample data
        <button className="reset" onClick={reset}>
          ↺ Reset
        </button>
      </div>
      {children}
      <div className="result" role="status">
        {result}
      </div>
    </div>
  );
}

export function VisitDemo() {
  const [step, setStep] = useState(0);
  const result = [
    'Check in on the phone to see what the office receives.',
    'Yes. Alex checked in at Oak School at 9:04 AM. Check out to finish the visit.',
    'Alex checked in at 9:04 AM and out at 11:02 AM. The office can see both times in one record.',
  ][step];
  return (
    <Demo reset={() => setStep(0)} result={result}>
      <div className="devices">
        <div className="mobile">
          <svg
            className="map"
            viewBox="0 0 180 140"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <rect width="180" height="140" fill="var(--map-land)" />
            <path
              fill="var(--map-park)"
              d="M0 0H60L90 44 0 100ZM150 97L180 80V140H165Z"
            />
            <path
              stroke="var(--map-road)"
              fill="none"
              strokeWidth="6"
              d="M0 25L170 140M32 0L180 99M0 125L180 4M10 0L90 140M110 0L180 128M0 72L126 0M62 140L180 57"
            />
            <circle
              cx="90"
              cy="70"
              r="42"
              fill="var(--map-radius-fill)"
              stroke="var(--blue)"
              strokeDasharray="3 4"
            />
            <circle
              cx="90"
              cy="70"
              r="10"
              fill="var(--blue)"
              stroke="var(--card-bg)"
              strokeWidth="4"
            />
            <rect
              x="60"
              y="5"
              width="60"
              height="12"
              rx="6"
              fill="var(--map-notch)"
            />
          </svg>
          <div className="pad">
            <b>Oak School</b>Music program
            <button onClick={() => setStep((step + 1) % 3)}>
              {['Check in', 'Check out', 'Try again'][step]}
            </button>
          </div>
        </div>
        <div className="app office">
          <div className="bar">CampusAccess　/　Office</div>
          <div className="pad">
            <b>Oak School · Today</b>
            <div className="row">
              Provider<strong>Alex R.</strong>
            </div>
            <div className="row">
              Arrival<em>{step ? '9:04 AM' : 'Pending'}</em>
            </div>
            <div className="row">
              Departure<em>{step === 2 ? '11:02 AM' : '—'}</em>
            </div>
          </div>
        </div>
      </div>
    </Demo>
  );
}

export function BooksDemo() {
  const [step, setStep] = useState(0);
  const hand = step === 2 ? 96 : 120,
    held = step === 1 ? 54 : 30;
  const result = [
    'A teacher requested 24 copies. Reserve them to see what’s left for another school.',
    'You can promise 66 copies to the next school. Of the 120 on hand, 54 are already reserved.',
    'Still 66. Shipping those 24 copies changed the shelf count, but you’d already set them aside.',
  ][step];
  return (
    <Demo reset={() => setStep(0)} result={result}>
      <div className="app books">
        <div className="bar">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.6"
          >
            <path d="M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21" />
          </svg>
          Joy for Books　/　Inventory
        </div>
        <div className="pad">
          <b>Grade 3 readers</b>
          <div className="numbers">
            <div>
              On hand<strong>{hand}</strong>
            </div>
            <div>
              Reserved<strong>{held}</strong>
            </div>
            <em>
              Available<strong>{hand - held}</strong>
            </em>
          </div>
          <div className="meter">
            <div style={{ width: `${(held / hand) * 100}%` }} />
          </div>
          <div className="row">
            Maple School<strong>24 copies</strong>
          </div>
          <button onClick={() => setStep((step + 1) % 3)}>
            {['Reserve 24 copies', 'Ship 24 copies', 'Try again'][step]}
          </button>
        </div>
      </div>
    </Demo>
  );
}
