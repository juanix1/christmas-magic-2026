import { useEffect, useMemo, useState } from 'react';

const CHRISTMAS = new Date('2026-12-25T00:00:00');
const quotes = [
  'May your home be filled with laughter, your heart with peace, and your days with beautiful memories.',
  'The best gift of Christmas is the love we share. May yours multiply this season.',
  'May the magic of Christmas bring you hope, kindness, and a thousand reasons to smile.',
  'Wishing you warm moments, joyful surprises, and blessings that last all year.',
  'May your Christmas sparkle with love and your New Year shine with possibility.'
];

function getTimeLeft() {
  const diff = Math.max(0, CHRISTMAS.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    arrived: diff === 0
  };
}

function makeMelody() {
  // A short, original bell-like festive melody generated in the browser.
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const notes = [659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25];
  const start = ctx.currentTime + 0.05;
  notes.forEach((frequency, index) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const at = start + index * 0.34;
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.13, at + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.29);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(at);
    oscillator.stop(at + 0.31);
  });
  window.setTimeout(() => ctx.close(), notes.length * 360 + 800);
}

function Snow() {
  const flakes = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    left: (i * 37) % 100,
    delay: (i % 11) * -1.7,
    duration: 8 + (i % 7) * 1.5,
    size: 3 + (i % 4) * 2
  })), []);
  return <div className="snow" aria-hidden="true">{flakes.map((flake, i) =>
    <i key={i} style={{ left: flake.left + '%', animationDelay: flake.delay + 's', animationDuration: flake.duration + 's', width: flake.size, height: flake.size }} />
  )}</div>;
}

function App() {
  const params = new URLSearchParams(window.location.search);
  const initialName = params.get('to') || '';
  const [recipient, setRecipient] = useState(initialName);
  const [sender, setSender] = useState(params.get('from') || '');
  const [time, setTime] = useState(getTimeLeft);
  const [celebrating, setCelebrating] = useState(getTimeLeft().arrived);
  const [musicOn, setMusicOn] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = getTimeLeft();
      setTime(next);
      if (next.arrived) setCelebrating(true);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const cleanName = recipient.trim();
  const shareUrl = new URL(window.location.href);
  if (cleanName) shareUrl.searchParams.set('to', cleanName);
  if (sender.trim()) shareUrl.searchParams.set('from', sender.trim());
  const personalLink = shareUrl.toString();

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(personalLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy your personalised Christmas link:', personalLink);
    }
  }

  function shareWhatsApp() {
    const greeting = cleanName
      ? `Hey ${cleanName}! I made a little Christmas surprise for you 🎄 Open it here: ${personalLink}`
      : `Here's a little Christmas magic for you 🎄 ${personalLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(greeting)}`, '_blank', 'noopener,noreferrer');
  }

  function playMusic() {
    makeMelody();
    setMusicOn(true);
    window.setTimeout(() => setMusicOn(false), 5000);
  }

  return (
    <main className="page">
      <Snow />
      <header className="topbar">
        <a className="brand" href="/" aria-label="Christmas Magic home"><span className="brand-star">✦</span> CHRISTMAS MAGIC <b>2026</b></a>
        <span className="top-note">A little joy, made personal</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span /> THE MOST WONDERFUL TIME OF THE YEAR <span /></div>
        <div className="hero-art" aria-hidden="true">
          <div className="glow" />
          <div className="tree"> <span className="star">✦</span><span className="tree-shape">▲<br/>▲▲<br/>▲▲▲<br/>▲▲▲▲</span><span className="trunk">▮</span></div>
          <span className="ornament o1">✧</span><span className="ornament o2">✦</span><span className="ornament o3">●</span>
          <span className="gift gift-one">🎁</span><span className="gift gift-two">🎁</span>
        </div>

        {celebrating ? (
          <div className="celebration">
            <p className="script">The wait is over</p>
            <h1>Merry Christmas{cleanName ? <>, <em>{cleanName}</em></> : ''}!</h1>
            <p className="subtitle">{sender ? `A special Christmas wish from ${sender}.` : 'Wishing you a season full of wonder, warmth and joy.'}</p>
            <div className="quote-card"><span className="quote-mark">“</span><p>{quotes[Number(new Date().getDate()) % quotes.length]}</p><span className="quote-mark closing">”</span></div>
            <button className="music-button" onClick={playMusic}>{musicOn ? '♪  Your Christmas tune is playing' : '♫  Play your Christmas surprise'}</button>
            <p className="small-note">Tap to hear an original festive bell melody.</p>
          </div>
        ) : (
          <div className="countdown-panel">
            <p className="script">A little Christmas magic is on its way</p>
            <h1>{cleanName ? <><em>{cleanName}</em>, your Christmas surprise</> : 'Christmas is coming'}</h1>
            <p className="subtitle">{sender ? `With love, from ${sender}` : 'Let the joy begin with a little countdown.'}</p>
            <div className="countdown" aria-label="Time until Christmas">
              {[['days', time.days], ['hours', time.hours], ['minutes', time.minutes], ['seconds', time.seconds]].map(([label, value]) =>
                <div className="time-card" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
              )}
            </div>
            <div className="until"><span>✧</span> UNTIL CHRISTMAS DAY <span>✧</span></div>
            <p className="teaser">Something lovely is waiting for you on December 25.</p>
          </div>
        )}
      </section>

      <section className="creator">
        <div className="creator-heading"><span className="creator-icon">✉</span><div><h2>Send a little Christmas magic</h2><p>Create a personal countdown link for someone special.</p></div></div>
        <div className="fields">
          <label>THEIR NAME<input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="e.g. Mary" maxLength={40} /></label>
          <label>YOUR NAME <span className="optional">(optional)</span><input value={sender} onChange={e => setSender(e.target.value)} placeholder="e.g. Alex" maxLength={40} /></label>
        </div>
        <div className="actions">
          <button className="primary-button" onClick={shareWhatsApp} disabled={!cleanName}>Share on WhatsApp <span>↗</span></button>
          <button className="secondary-button" onClick={copyLink} disabled={!cleanName}>{copied ? 'Link copied ✓' : 'Copy personal link'} <span>⧉</span></button>
        </div>
        {!cleanName && <p className="helper">Add their name to create a personalised link.</p>}
        <p className="privacy-note">No account needed. Each person gets their own special link.</p>
      </section>

      <footer><span>MADE WITH <b>♥</b> AND A LITTLE CHRISTMAS MAGIC</span><span>✦ 25 DECEMBER 2026 ✦</span></footer>
    </main>
  );
}

export default App;
