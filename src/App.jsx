import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import MarketingSite from './MarketingSite';

gsap.registerPlugin(useGSAP);

export default function App() {
  const [state, setState] = useState('DROP'); // DROP → PROMPT → REVEAL → BOOK
  const [bgFrame, setBgFrame] = useState(null);

  const dropRef = useRef(null);
  const promptRef = useRef(null);
  const revealRef = useRef(null);
  const bookRef = useRef(null);
  const calMountedRef = useRef(false);

  // Kick off drop video on mount. Muted + playsInline keeps autoplay safe on iOS.
  useEffect(() => {
    const v = dropRef.current;
    if (!v) return;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }, []);

  // Mount Cal.com inline embed once the booking container is in the DOM (REVEAL).
  useEffect(() => {
    if (state !== 'REVEAL' && state !== 'BOOK') return;
    if (calMountedRef.current) return;
    calMountedRef.current = true;

    (function (C, A, L) {
      let p = function (a, ar) { a.q.push(ar); };
      let d = C.document;
      C.Cal = C.Cal || function () {
        let cal = C.Cal; let ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement('script')).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () { p(api, arguments); };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ['initNamespace', namespace]);
          } else {
            p(cal, ar);
          }
          return;
        }
        p(cal, ar);
      };
    })(window, 'https://app.cal.com/embed/embed.js', 'init');

    window.Cal('init', '15-min-meeting', { origin: 'https://app.cal.com' });
    window.Cal.ns['15-min-meeting']('inline', {
      elementOrSelector: '#my-cal-inline-15-min-meeting',
      config: { layout: 'month_view' },
      calLink: 'patrick-dean/15-min-meeting',
    });
    window.Cal.ns['15-min-meeting']('ui', {
      theme: 'light',
      hideEventTypeDetails: false,
      layout: 'month_view',
      styles: { branding: { brandColor: '#DC2626' } },
      cssVarsPerTheme: {
        light: {
          'cal-brand': '#DC2626',
          'cal-brand-emphasis': '#B91C1C',
          'cal-text': '#1A1A1A',
          'cal-text-emphasis': '#110A0D',
          'cal-text-muted': '#3F2A32',
          'cal-text-subtle': '#987C87',
          'cal-border': '#F1EAED',
          'cal-border-emphasis': '#987C87',
          'cal-bg': '#FFFAFC',
          'cal-bg-emphasis': '#FFF8F4',
          'cal-bg-subtle': '#FFF7FA',
          'cal-bg-inverted': '#390A1A',
          'cal-text-inverted': '#FFF7FA',
        },
      },
    });
  }, [state]);

  const handleDropTime = (e) => {
    const v = e.target;
    const d = v.duration;
    if (!Number.isFinite(d) || d <= 0) return;
    // Reveal the button just before the drop ends so it lands as the penny settles.
    if (state === 'DROP' && d - v.currentTime < 0.4) setState('PROMPT');
  };

  const handleDropEnded = () => {
    if (state === 'DROP') setState('PROMPT');
  };

  const handleClick = () => {
    if (state !== 'PROMPT') return;
    // Play reveal synchronously inside the user gesture so iOS Safari allows it.
    const v = revealRef.current;
    if (v) {
      const p = v.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    setState('REVEAL');
  };

  const handleRevealEnded = () => {
    if (state !== 'REVEAL') return;
    const video = revealRef.current;
    if (video) {
      // iOS Safari blanks the <video> after `ended`; pin it to the final frame.
      try {
        video.pause();
        if (Number.isFinite(video.duration) && video.duration > 0) {
          video.currentTime = Math.max(0, video.duration - 0.05);
        }
      } catch (e) {}
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || window.innerWidth;
        canvas.height = video.videoHeight || window.innerHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        setBgFrame(canvas.toDataURL('image/jpeg', 0.9));
      } catch (e) {
        // cross-origin or tainted canvas — proceed without frame
      }
    }
    setState('BOOK');
  };

  useGSAP(() => {
    if (state === 'PROMPT') {
      gsap.fromTo(
        promptRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );
      const btn = promptRef.current?.querySelector('button');
      if (btn) {
        gsap.fromTo(
          btn,
          { scale: 0.82 },
          { scale: 1, duration: 0.7, ease: 'back.out(1.8)' }
        );
      }
    }
    if (state === 'REVEAL') {
      gsap.to(promptRef.current, { opacity: 0, duration: 0.25, ease: 'power2.out' });
      gsap.to(dropRef.current, { opacity: 0, duration: 0.25, ease: 'power2.out' });
      gsap.to(revealRef.current, { opacity: 1, duration: 0.25, ease: 'power2.out' });
    }
    if (state === 'BOOK') {
      gsap.to(revealRef.current, { opacity: 0, duration: 0.5, ease: 'power2.out' });
      gsap.to(dropRef.current, { opacity: 0, duration: 0.5, ease: 'power2.out' });
      gsap.fromTo(
        bookRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      );
    }
  }, { dependencies: [state] });

  return (
    <main className={`w-screen min-h-screen bg-white ${state !== 'BOOK' ? 'h-screen overflow-hidden' : ''}`}>
      <div id="cal-section" className={`relative h-[100svh] overflow-hidden ${state === 'BOOK' ? 'bg-brand-700' : ''}`}>
        <video
          ref={dropRef}
          src="/drop.mp4"
          poster="/penny.jpg"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleDropTime}
          onEnded={handleDropEnded}
        />

        <video
          ref={revealRef}
          src="/reveal.mp4"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          muted
          playsInline
          preload="metadata"
          onEnded={handleRevealEnded}
          style={{ opacity: 0 }}
        />

        <div
          ref={promptRef}
          className={`absolute inset-0 flex flex-col items-center justify-center z-10 ${
            state === 'PROMPT' ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          style={{ opacity: 0 }}
        >
          <p className="font-display text-3xl sm:text-4xl text-brand-700 mb-8">
            Has the penny dropped?
          </p>
          <button
            type="button"
            onClick={handleClick}
            className="relative group overflow-hidden bg-brand-700 hover:bg-accent-red px-12 py-5 sm:px-16 sm:py-6 cursor-pointer min-h-[44px] transition-colors duration-300"
            aria-label="Pick it up?"
          >
            <span className="relative font-display text-2xl sm:text-3xl font-semibold text-white">
              Pick it up?
            </span>
          </button>
        </div>

        {(state === 'REVEAL' || state === 'BOOK') && (
          <div
            ref={bookRef}
            className={`absolute inset-0 z-20 flex flex-col overflow-y-auto ${
              state === 'BOOK' ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{
              opacity: 0,
            }}
          >
            <p className="font-display font-bold text-[6vw] sm:text-[4.5vw] lg:text-[56px] leading-none text-center text-white/30 select-none whitespace-nowrap py-8 sm:py-12 shrink-0">
              Dean &amp; Wiseman
            </p>
            <div
              id="my-cal-inline-15-min-meeting"
              className="flex-1 min-h-0 flex items-center justify-center -mt-8 sm:-mt-12"
              style={{ width: '100%', overflow: 'auto' }}
            />
            {state === 'BOOK' && (
              <div className="-mt-14 sm:-mt-16 pb-6 flex flex-col items-center gap-1 text-white/80 shrink-0 animate-[pulse_2.4s_ease-in-out_infinite]">
                <p className="text-center font-body text-base sm:text-lg font-medium tracking-wide">
                  Scroll to learn more
                </p>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            )}
          </div>
        )}
      </div>

      <MarketingSite />
    </main>
  );
}
