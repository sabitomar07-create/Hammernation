'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { COLORWAYS } from '@/lib/colorways';
import { useDrag, prefersStill } from '@/lib/useDrag';
import { HERO, POSES } from './rig';
import Stage from './Stage';
import Hero from './Hero';
import Chapters from './Chapters';
import Lab from './Lab';
import Drop from './Drop';
import Collections from './Collections';
import Shop from './Shop';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {
  const root = useRef(null);
  const rig = useRef({ ...HERO, intro: 0 });
  const focus = useRef(null);
  const [spin, drag] = useDrag();
  const [paint, setPaint] = useState(COLORWAYS.forge);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);

  useGSAP(() => {
    // Scroll-scrubbed camera: one segment per full-height section.
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut', duration: 0.84 },
      scrollTrigger: { trigger: '[data-hero]', start: 'top top', endTrigger: '#lab', end: 'top top', scrub: 0.7 },
    });
    POSES.forEach((pose, i) => tl.to(rig.current, pose, i + 0.08));
    tl.set({}, {}, POSES.length);

    gsap.utils.toArray('[data-zone]').forEach((el) => {
      ScrollTrigger.create({
        trigger: el, start: 'top 45%', end: 'bottom 45%',
        onToggle: (s) => {
          if (s.isActive) focus.current = el.dataset.zone;
          else if (focus.current === el.dataset.zone) focus.current = null;
        },
      });
      gsap.from(el.querySelectorAll('[data-line]'), {
        yPercent: 110, stagger: 0.08, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 20%', scrub: 0.5 },
      });
    });

    gsap.to('[data-wordmark]', { yPercent: -35, opacity: 0, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom 35%', scrub: true } });
    ScrollTrigger.create({ trigger: '#stage', start: 'top bottom', end: 'bottom top', onToggle: (s) => setActive(s.isActive) });
  }, { scope: root });

  // The strike: letters slam down, the page takes the hit, then the shoe lands.
  useGSAP(() => {
    if (!ready) return;
    if (prefersStill()) { rig.current.intro = 1; return; }
    gsap.timeline()
      .fromTo('[data-letter]', { yPercent: -130, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.42, ease: 'power4.in', stagger: 0.055 })
      .fromTo('[data-shake]', { y: 0 }, { y: 14, duration: 0.06, yoyo: true, repeat: 3, ease: 'none' })
      .fromTo('[data-flash]', { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 0, duration: 0.8, ease: 'expo.out' }, '<')
      .to(rig.current, { intro: 1, duration: 1.3, ease: 'expo.out' }, '<0.05')
      .fromTo('[data-rise]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, '<0.2');
  }, { scope: root, dependencies: [ready] });

  useEffect(() => {
    // never leave the page blank if the 3D assets are slow
    const t = setTimeout(() => setReady(true), 6000);
    const hash = location.hash.slice(1);
    const h = hash && setTimeout(() => document.getElementById(hash)?.scrollIntoView(), 350);
    return () => { clearTimeout(t); clearTimeout(h); };
  }, []);

  return (
    <main ref={root}>
      <div id="stage" className="relative">
        <div className="pointer-events-none sticky top-0 z-10 h-[100svh]">
          <Stage rig={rig} spin={spin} paint={paint} focus={focus} active={active} onReady={() => setReady(true)} />
          {!ready && <p role="status" className="absolute inset-x-0 bottom-1/3 text-center text-sm text-steel motion-safe:animate-pulse">Heating the forge</p>}
        </div>
        <div className="-mt-[100svh]">
          <Hero drag={drag} paint={paint} setPaint={setPaint} />
          <Chapters />
          <Lab drag={drag} paint={paint} setPaint={setPaint} />
        </div>
      </div>
      <div className="relative z-20 bg-black">
        <Drop />
        <Collections />
        <Shop />
        <Footer />
      </div>
    </main>
  );
}
