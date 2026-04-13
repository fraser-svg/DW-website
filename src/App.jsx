import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { InlineWidget } from 'react-calendly';

gsap.registerPlugin(useGSAP);

export default function App() {
  const [state, setState] = useState('IDLE'); // IDLE → REVEAL → BOOK

  const idleRef = useRef(null);
  const videoRef = useRef(null);
  const bookRef = useRef(null);

  const handleClick = () => {
    if (state !== 'IDLE') return;
    // Kick off play() synchronously inside the user gesture so iOS Safari allows it.
    const v = videoRef.current;
    if (v) {
      const p = v.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    setState('REVEAL');
  };

  const handleTimeUpdate = (e) => {
    const v = e.target;
    const d = v.duration;
    if (!Number.isFinite(d) || d <= 0) return;
    if (state === 'REVEAL' && d - v.currentTime < 0.6) setState('BOOK');
  };

  const handleEnded = () => {
    if (state === 'REVEAL') setState('BOOK');
  };

  useGSAP(() => {
    if (state === 'REVEAL') {
      gsap.to(idleRef.current, { opacity: 0, duration: 0.25, ease: 'power2.out' });
      gsap.to(videoRef.current, { opacity: 1, duration: 0.25, ease: 'power2.out' });
    }
    if (state === 'BOOK') {
      gsap.to(videoRef.current, { opacity: 0, duration: 0.6, ease: 'power2.inOut' });
      gsap.fromTo(
        bookRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      );
    }
  }, { dependencies: [state] });

  return (
    <main className="relative w-screen h-[100svh] bg-white overflow-hidden">
      {/* Reveal video — always mounted so the ref exists when the user clicks. */}
      <video
        ref={videoRef}
        src="/reveal.mp4"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        style={{ opacity: 0 }}
      />

      {/* IDLE: static penny + button. Z-index keeps it above the (still hidden) video. */}
      <div
        ref={idleRef}
        className={`absolute inset-0 flex flex-col items-center justify-center z-10 ${
          state === 'IDLE' ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <img
          src="/penny.jpg"
          alt=""
          draggable="false"
          className="absolute inset-0 w-full h-full object-cover select-none"
        />
        <button
          type="button"
          onClick={handleClick}
          className="relative -translate-y-[18vh] sm:-translate-y-[14vh] group overflow-hidden border border-[#cf0a2c] bg-white/0 px-12 py-5 sm:px-16 sm:py-6 cursor-pointer min-h-[44px]"
          aria-label="Pick it up"
        >
          <div className="absolute inset-0 bg-[#cf0a2c] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]" />
          <span className="relative text-2xl sm:text-3xl font-medium italic tracking-[0.2em] text-[#cf0a2c] group-hover:text-white transition-colors duration-300">
            Pick it up
          </span>
        </button>
      </div>

      {/* BOOK: Calendly inline. Lazy-mounted at REVEAL so it warms up under the video, then fades in. */}
      {state !== 'IDLE' && (
        <div
          ref={bookRef}
          className={`absolute inset-0 z-20 ${
            state === 'BOOK' ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          style={{ opacity: 0 }}
        >
          <InlineWidget
            url="https://calendly.com/fraser-lfgtomarket/30min"
            styles={{ height: '100svh', width: '100%' }}
            pageSettings={{
              backgroundColor: 'ffffff',
              hideEventTypeDetails: false,
              hideLandingPageDetails: false,
              primaryColor: 'cf0a2c',
              textColor: '1a1a1a',
            }}
          />
        </div>
      )}
    </main>
  );
}
