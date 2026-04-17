import React, { useState, useEffect, useRef } from 'react';

function StickyNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/20 transition-transform duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-container mx-auto px-6 flex items-center justify-between h-16">
        <button
          onClick={() => scrollTo('cal-section')}
          className="font-display text-xl font-semibold tracking-wide text-brand-700"
        >
          Dean &amp; Wiseman
        </button>

        <button
          onClick={() => scrollTo('cal-section')}
          className="bg-brand-700 text-white font-display text-sm font-semibold px-6 py-3 hover:bg-accent-red transition-colors duration-300 min-h-[44px]"
        >
          Book a call
        </button>
      </div>
    </nav>
  );
}

export default function MarketingSite() {
  return (
    <>
      <StickyNav />

      {/* HERO — LIGHT */}
      <section className="bg-surface-400 pt-section-top pb-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-[88px] leading-tight text-brand-700">
            You've read the mirror. Here's what happens next.
          </h1>
        </div>
      </section>

      {/* THE LETTER — LIGHT */}
      <section className="bg-surface-400 pb-section-bottom">
        <div className="max-w-3xl mx-auto px-6">
          <div className="font-display text-[20px] sm:text-[22px] text-text-secondary [&>p+p]:mt-[2em]" style={{ lineHeight: '1.75' }}>
            <p>
              The call is twenty minutes. We walk through your mirror together. What we found, what it is costing you, and what the first ninety days would look like if we worked together. You'll leave with a clear picture whether we said anything in the letter you did not already know, or whether the numbers change how you think about it.
            </p>
            <p>
              No pitch deck. No follow-up sequence. If the fit is wrong, we both find out inside twenty minutes and you get your morning back.
            </p>
            <p>
              If the fit is right, what you get is straightforward: we handle everything a head of marketing would handle, quietly, in the background, so you can keep doing the work that matters. The homepage that actually sounds like your firm. The press and credentials pulled onto your own domain. The analytics wired so you can see where enquiries come from. The review programme that turns five-star clients into visible proof. The campaigns, the copy, the pages. Built and shipped, not proposed and forgotten.
            </p>
            <p>
              One senior marketer on your account. No juniors. No account managers. No one relaying your brief through people who have never met you.
            </p>
          </div>
        </div>
      </section>

      {/* CTA + FOOTER — DARK */}
      <section className="bg-brand-700 pt-section-top pb-0 relative overflow-hidden">
        <div className="max-w-container mx-auto px-6">
          <div className="text-center">
            <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-tight text-text-on-dark">
              Pick up the penny.
            </h2>
            <button
              onClick={() => document.getElementById('cal-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-10 bg-surface-400 text-brand-700 font-display text-base font-semibold px-8 py-4 hover:bg-accent-red hover:text-white transition-colors duration-300 min-h-[44px]"
            >
              Book a call
            </button>
          </div>
        </div>

        {/* FOOTER WATERMARK */}
        <div className="mt-20">
          <p className="font-display font-bold text-center text-text-on-dark/[0.04] select-none whitespace-nowrap" style={{ width: '95vw', margin: '0 auto', fontSize: '11.5vw', lineHeight: 1, paddingBottom: 0, marginBottom: 0 }}>
            Dean &amp; Wiseman
          </p>
        </div>
      </section>
    </>
  );
}
