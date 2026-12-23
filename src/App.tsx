import { useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ApprovalFlowSection } from './components/ApprovalFlowSection';
import { ConnectorsSection } from './components/ConnectorsSection';
import { KnowledgeTreeSection } from './components/KnowledgeTreeSection';
import { StackedCardsSection } from './components/StackedCardsSection';
import { FooterSection } from './components/FooterSection';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export function App() {
  const [flowProgress, setFlowProgress] = useState(1);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        wide: '(min-width: 801px) and (min-height: 700px)',
      },
      (context) => {
        const { motion, wide } = context.conditions ?? {};
        if (!motion) {
          setFlowProgress(1);
          return;
        }

        ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1,
          smoothTouch: false,
        });

        setFlowProgress(0);

        ScrollTrigger.create(
          wide
            ? {
                trigger: '#flow',
                start: 'center center',
                end: '+=1600',
                pin: true,
                onUpdate: (self) => setFlowProgress(self.progress * 1.15),
              }
            : {
                trigger: '#panel',
                start: 'top 75%',
                end: 'bottom 75%',
                onUpdate: (self) => setFlowProgress(self.progress),
              },
        );

        if (wide) {
          const cards = gsap.utils.toArray<HTMLElement>('.card').slice(0, -1);
          cards.forEach((card) => {
            ScrollTrigger.create({
              trigger: card,
              start: 'bottom bottom',
              end: '+=100%',
              pin: true,
              pinSpacing: false,
            });
          });
        }

        gsap.fromTo(
          '.shell',
          { scale: 0.9, transformOrigin: '50% 0' },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.shell',
              start: 'top bottom',
              end: 'top 20%',
              scrub: true,
            },
          },
        );

        ScrollTrigger.refresh();
        return () => setFlowProgress(1);
      },
    );

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLAnchorElement;
      const href = target.getAttribute('href');
      const smoother = ScrollSmoother.get();
      if (smoother && href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        smoother.scrollTo(href, true, 'top top');
      }
    };

    const anchorLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    );
    anchorLinks.forEach((a) => a.addEventListener('click', handleAnchorClick));

    return () => {
      anchorLinks.forEach((a) => a.removeEventListener('click', handleAnchorClick));
      mm.revert();
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="fixed -left-[9999px] top-3 z-[100] rounded-md bg-paper px-3.5 py-2 text-ink focus:left-5"
      >
        Skip to content
      </a>

      <Navbar />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="main-content">
            <HeroSection />
            <ApprovalFlowSection progress={flowProgress} />
            <ConnectorsSection />
            <KnowledgeTreeSection />
            <StackedCardsSection />
          </main>
          <FooterSection />
        </div>
      </div>
    </>
  );
}

export default App;
