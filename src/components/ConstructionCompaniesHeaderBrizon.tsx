// @ts-nocheck
"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NUM_SLICES = 14;

export interface HeaderProps {
  onCollabClick?: () => void;
  onProjectsClick?: () => void;
  className?: string;
}

export interface HeroSlide {
  id: number;
  bgImage: string;
  kicker: string;
  headingSegments: Array<{ text: string; isMuted?: boolean }>;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    bgImage: '/images/sa1.jpg',
    kicker: 'AI ENGINEERING & SOFTWARE STUDIO - Est. 2016',
    headingSegments: [
      { text: 'WE BUILD ' },
      { text: 'INTELLIGENT ', isMuted: true },
      { text: 'PRODUCTS AND ' },
      { text: 'AI SYSTEMS ', isMuted: true },
      { text: 'THAT TURN ' },
      { text: 'IDEAS ', isMuted: true },
      { text: 'INTO ' },
      { text: 'SCALABLE ', isMuted: true },
      { text: 'PLATFORMS DEFINED BY PERFORMANCE, ' },
      { text: 'CLEAN CODE, ', isMuted: true },
      { text: 'AND PURPOSE.' },
    ],
  },
  {
    id: 2,
    bgImage: '/images/ai-hero-2.jpg',
    kicker: 'MACHINE LEARNING & DATA ENGINEERING - Est. 2016',
    headingSegments: [
      { text: 'TRAINING MODELS ' },
      { text: 'THAT THINK ', isMuted: true },
      { text: 'WITH PRECISION ' },
      { text: 'DATA PIPELINES, ', isMuted: true },
      { text: 'REAL-TIME ' },
      { text: 'INFERENCE, ', isMuted: true },
      { text: 'AND SCALABLE ' },
      { text: 'CLOUD ARCHITECTURE ', isMuted: true },
      { text: 'DESIGNED FOR ' },
      { text: 'THE FUTURE.' },
    ],
  },
  {
    id: 3,
    bgImage: '/images/ai-hero-3.jpg',
    kicker: 'FULL-STACK DEVELOPMENT & DEVOPS - Est. 2016',
    headingSegments: [
      { text: 'SHIPPING ROBUST ' },
      { text: 'SOFTWARE ', isMuted: true },
      { text: 'WITH MODERN ' },
      { text: 'FRAMEWORKS, ', isMuted: true },
      { text: 'AUTOMATED ' },
      { text: 'PIPELINES, ', isMuted: true },
      { text: 'AND SECURE ' },
      { text: 'CLOUD NATIVE ', isMuted: true },
      { text: 'SYSTEMS BUILT ON ' },
      { text: 'PRECISION.' },
    ],
  },
  {
    id: 4,
    bgImage: '/images/ai-hero-4.jpg',
    kicker: 'AI AUTOMATION & PRODUCT DESIGN - Est. 2016',
    headingSegments: [
      { text: 'MERGING HUMAN ' },
      { text: 'INSIGHT ', isMuted: true },
      { text: 'WITH ADVANCED ' },
      { text: 'ALGORITHMS ', isMuted: true },
      { text: 'TO CRAFT ' },
      { text: 'DISTINCTIVE ' },
      { text: 'INTERFACES AND ' },
      { text: 'INTELLIGENT ', isMuted: true },
      { text: 'PRODUCTS POWERED BY ' },
      { text: 'INNOVATION.' },
    ],
  },
];

function HeaderActionButton({
  text,
  onClick,
  variant = 'primary',
}: {
  text: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isPrimary = variant === 'primary';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={"group inline-flex items-center justify-center gap-[16px] px-[32px] py-[16px] h-[58px] min-w-[220px] sm:w-[238px] rounded-[8px] cursor-pointer transition-colors duration-200 " + (
        isPrimary
          ? 'bg-[#FC6315] border border-[#FC6315] hover:bg-[#e5570e] hover:border-[#e5570e] active:bg-[#c84909] text-[#FFFAF1]'
          : 'bg-transparent border border-white/20 hover:bg-white/10 hover:border-white/40 active:bg-white/15 text-[#FEFFFE]'
      )}
      style={{
        boxShadow: 'none',
        transform: 'none',
      }}
    >
      <span className="brixzon-tanker uppercase text-[24px] leading-none whitespace-nowrap inline-flex overflow-hidden select-none">
        {text.split('').map((char, index) => (
          <motion.span
            key={char + '-' + index + '-' + (isHovered ? 'h' : 'i')}
            initial={isHovered ? { opacity: 0 } : { opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.18,
              delay: isHovered ? index * 0.025 : 0,
              ease: 'easeOut' as const,
            }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </span>

      <div className="relative overflow-hidden w-[20px] h-[20px] shrink-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={isHovered ? { x: '140%', opacity: 0 } : { x: '0%', opacity: 1 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg
            className="w-[20px] h-[20px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </motion.div>
        <motion.div
          initial={{ x: '-140%', opacity: 0 }}
          animate={isHovered ? { x: '0%', opacity: 1 } : { x: '-140%', opacity: 0 }}
          transition={{ duration: 0.25, delay: 0.04, ease: [0.22, 1, 0.36, 1] as const }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg
            className="w-[20px] h-[20px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </motion.div>
      </div>
    </button>
  );
}

export default function Header({ onCollabClick, onProjectsClick, className }: HeaderProps) {
  const [activeMenu, setActiveMenu] = useState<string>('Home');
  const [scrollY, setScrollY] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isPinned, setIsPinned] = useState<boolean>(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState<boolean>(true);

  const heroRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [targetSlide, setTargetSlide] = useState<number>(1);
  const [sweepProgress, setSweepProgress] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [hoverPos, setHoverPos] = useState<number>(0.5);
  const [hoverIntensity, setHoverIntensity] = useState<number>(0);
  const isHoveringRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const hoverAnimRef = useRef<number | null>(null);

  const [typedLength, setTypedLength] = useState<number>(0);
  const [isTypingComplete, setIsTypingComplete] = useState<boolean>(false);

  const activeSlide = HERO_SLIDES[currentSlide];
  const fullHeadingText = useMemo(() => {
    return activeSlide.headingSegments.map((s) => s.text).join('');
  }, [activeSlide]);

  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.bgImage;
    });
  }, []);

  const triggerTransition = useCallback((nextIndex?: number) => {
    if (isTransitioning) return;
    const next = nextIndex !== undefined ? nextIndex : (currentSlide + 1) % HERO_SLIDES.length;
    if (next === currentSlide) return;

    setTargetSlide(next);
    setIsTransitioning(true);

    const startTime = performance.now();
    const duration = 1250;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setSweepProgress(eased);

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        setCurrentSlide(next);
        setTargetSlide((next + 1) % HERO_SLIDES.length);
        setSweepProgress(0);
        setIsTransitioning(false);
      }
    };

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    animFrameRef.current = requestAnimationFrame(animate);
  }, [currentSlide, isTransitioning]);

  useEffect(() => {
    if (isTransitioning) return;

    const timer = setTimeout(() => {
      triggerTransition();
    }, 4500);

    return () => clearTimeout(timer);
  }, [currentSlide, isTransitioning, triggerTransition]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));

    isHoveringRef.current = true;
    setHoverPos(x);
    if (!isTransitioning) {
      setHoverIntensity(0.92);
      setTargetSlide((currentSlide + 1) % HERO_SLIDES.length);
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));

    isHoveringRef.current = true;
    setHoverPos(x);
    if (!isTransitioning) {
      setHoverIntensity(0.92);
      setTargetSlide((currentSlide + 1) % HERO_SLIDES.length);
    }
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    if (!isTransitioning) {
      const startTime = performance.now();
      const startIntensity = hoverIntensity;
      const fadeDuration = 320;

      const fadeOut = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / fadeDuration);
        setHoverIntensity(startIntensity * (1 - t));
        if (t < 1) {
          hoverAnimRef.current = requestAnimationFrame(fadeOut);
        } else {
          setHoverIntensity(0);
        }
      };

      if (hoverAnimRef.current) cancelAnimationFrame(hoverAnimRef.current);
      hoverAnimRef.current = requestAnimationFrame(fadeOut);
    }
  };

  const handleSelectSlide = (idx: number) => {
    if (idx === currentSlide) return;
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    triggerTransition(idx);
  };

  useEffect(() => {
    setTypedLength(0);
    setIsTypingComplete(false);

    let charIndex = 0;
    const totalChars = fullHeadingText.length;

    const typingInterval = setInterval(() => {
      charIndex += 1;
      setTypedLength(charIndex);

      if (charIndex >= totalChars) {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 18);

    return () => clearInterval(typingInterval);
  }, [currentSlide, fullHeadingText]);

  useEffect(() => {
    let ticking = false;
    let lastY = window.scrollY;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const diff = currentY - lastY;

          setScrollY(currentY);

          if (currentY > 180) {
            setIsPinned(true);
            if (diff > 4) {
              setIsHeaderVisible(true);
            } else if (diff < -4) {
              setIsHeaderVisible(false);
            }
          } else {
            setIsPinned(false);
            setIsHeaderVisible(true);
          }

          lastY = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollProgress = Math.min(scrollY / 180, 1);
  const logoScale = 1 - scrollProgress * (1 - 36 / 105);
  const logoHeight = 105 - scrollProgress * (105 - 36);

  const menuItems = useMemo(
    () => [
      { id: 'Home', label: 'Home' },
      { id: 'About', label: 'About' },
      { id: 'Services', label: 'Services' },
      { id: 'Contact', label: 'CONTACT' },
    ],
    []
  );

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap" rel="stylesheet" />

      <header className={"relative w-full overflow-hidden bg-[#11201B] text-[#FEFFFE] font-['Inter_Tight',sans-serif] " + (className || "")}>
        <style>{"@font-face { font-family: 'Tanker'; src: url('https://cdn.jiro.build/Brixzon/All%20SVG/Tanker-Regular.otf') format('opentype'); font-weight: 400; font-style: normal; font-display: swap; } .brixzon-tanker { font-family: 'Tanker', sans-serif; font-weight: 400; } .brixzon-inter-tight { font-family: 'Inter Tight', sans-serif; } .brixzon-no-shadow, .brixzon-no-shadow * { box-shadow: none !important; text-shadow: none !important; } .brixzon-cap-trim { line-height: 90%; }"}</style>

        <div
          ref={heroRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="brixzon-no-shadow relative w-full min-h-[900px] lg:min-h-screen flex flex-col justify-between items-start bg-[#11201B]"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 flex flex-row pointer-events-none select-none overflow-hidden">
              {Array.from({ length: NUM_SLICES }).map((_, k) => {
                let newImagePercent = 0;
                let oldImageHidePercent = 0;
                let isSlatActive = false;

                if (isTransitioning) {
                  const start = (k / NUM_SLICES) * 0.5;
                  const duration = 0.5;
                  const pk = Math.max(0, Math.min(1, (sweepProgress - start) / duration));

                  newImagePercent = pk * 100;
                  oldImageHidePercent = pk * 100;
                  isSlatActive = pk > 0.01 && pk < 0.99;
                } else if (hoverIntensity > 0.001) {
                  const centerK = hoverPos * NUM_SLICES;
                  const d = Math.abs((k + 0.5) - centerK);
                  const R = 2.5;
                  if (d < R) {
                    const falloff = Math.cos((d / R) * (Math.PI / 2));
                    const slitWidth = Math.pow(falloff, 1.2) * (0.045 * hoverIntensity);
                    oldImageHidePercent = slitWidth * 100;
                    newImagePercent = 0;
                    isSlatActive = slitWidth > 0.002;
                  }
                }

                return (
                  <div
                    key={k}
                    className={"relative h-full flex-1 overflow-hidden bg-[#11201B] transition-[border-color] duration-150 " + (
                      isSlatActive ? 'border-r border-[#11201B]/95' : 'border-r-0'
                    )}
                  >
                    {oldImageHidePercent < 99.9 && (
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{
                          clipPath: oldImageHidePercent > 0.1
                            ? 'inset(0 0 0 ' + oldImageHidePercent + '%)'
                            : 'none',
                        }}
                      >
                        <img
                          src={HERO_SLIDES[currentSlide].bgImage}
                          alt="AI and software engineering background"
                          className="absolute top-0 h-full max-w-none object-cover select-none pointer-events-none"
                          style={{
                            width: (NUM_SLICES * 100) + '%',
                            left: '-' + (k * 100) + '%',
                          }}
                          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                            const target = e.currentTarget;
                            if (!target.src.includes('unsplash')) {
                              target.src =
                                'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80';
                            }
                          }}
                        />
                      </div>
                    )}

                    {newImagePercent > 0.1 && (
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{
                          clipPath: 'inset(0 ' + Math.max(0, Math.min(100, 100 - newImagePercent)) + '% 0 0)',
                        }}
                      >
                        <img
                          src={HERO_SLIDES[targetSlide].bgImage}
                          alt="AI and software engineering background"
                          className="absolute top-0 h-full max-w-none object-cover select-none pointer-events-none"
                          style={{
                            width: (NUM_SLICES * 100) + '%',
                            left: '-' + (k * 100) + '%',
                          }}
                          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                            const target = e.currentTarget;
                            if (!target.src.includes('unsplash')) {
                              target.src =
                                'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80';
                            }
                          }}
                        />
                      </div>
                    )}

                    {isSlatActive && (
                      <div
                        className="absolute top-0 bottom-0 w-[2.5px] bg-[#11201B] pointer-events-none z-[1]"
                        style={{
                          left: (isTransitioning ? newImagePercent : oldImageHidePercent) + '%',
                          boxShadow: '0 0 6px rgba(0,0,0,0.95), -1px 0 2px rgba(255,255,255,0.1)',
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="absolute inset-0 bg-[#11201B]/40 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#11201B]/60 via-transparent to-[#11201B]/85 pointer-events-none" />
          </div>

          <div
            className="relative z-10 w-full max-w-[1600px] mx-auto min-h-[900px] lg:min-h-screen flex flex-col justify-between px-6 sm:px-10 md:px-16 xl:px-[90px] pb-[40px] transition-all duration-300"
            style={{
              paddingTop: isPinned ? '127px' : '22px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
              className={"w-full transition-all duration-300 ease-out select-none " + (
                isPinned
                  ? ('fixed top-0 left-0 right-0 z-50 w-full bg-[#11201B]/95 backdrop-blur-md border-b border-[rgba(255,250,240,0.12)] px-6 sm:px-10 md:px-16 xl:px-[90px] py-3.5 flex flex-row justify-between items-center transform ' + (
                      isHeaderVisible
                        ? 'translate-y-0 opacity-100 shadow-none'
                        : '-translate-y-full opacity-0 pointer-events-none'
                    ))
                  : 'relative w-full max-w-[1420px] mx-auto flex flex-row justify-between items-start'
              )}
              style={{
                minHeight: isPinned ? '60px' : (logoHeight + 'px'),
              }}
            >
              <div
                className="flex flex-row items-start gap-[6px] origin-top-left transition-transform duration-100 ease-out select-none cursor-pointer"
                style={{
                  transform: isPinned ? 'scale(0.3428)' : 'scale(' + logoScale + ')',
                  transformOrigin: 'top left',
                  height: isPinned ? '36px' : (logoHeight + 'px'),
                }}
                onClick={() => {
                  setActiveMenu('Home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span
                  className="brixzon-tanker uppercase tracking-normal text-[#FEFFFE] leading-[90%] block"
                  style={{
                    fontSize: '140px',
                    lineHeight: '90%',
                    color: '#FEFFFE',
                  }}
                >
                  BRIXZON
                </span>

                <span
                  className="brixzon-tanker text-[#FEFFFE] block select-none"
                  style={{
                    fontSize: '47.825px',
                    lineHeight: '65px',
                    color: '#FEFFFE',
                  }}
                >
                  &reg;
                </span>
              </div>

              <nav
                aria-label="Main Navigation"
                className={"hidden md:flex flex-row items-center gap-[24px] lg:gap-[32px] " + (
                  isPinned ? 'pt-0' : 'pt-3'
                )}
              >
                {menuItems.map((item) => {
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveMenu(item.id);
                        if (item.id === 'About') {
                          const el = document.getElementById('about');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        } else if (item.id === 'Services') {
                          const el = document.getElementById('services');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        } else if (item.id === 'Projects') {
                          const el = document.getElementById('projects');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        } else if (item.id === 'Home') {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="brixzon-tanker uppercase text-[24px] leading-none transition-colors duration-200 outline-none focus-visible:ring-1 focus-visible:ring-[#FC6315] rounded-sm cursor-pointer"
                      style={{
                        color: isActive ? '#FC6315' : 'rgba(255, 255, 255, 0.7)',
                      }}
                      onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                        if (!isActive) {
                          e.currentTarget.style.color = '#FEFFFE';
                        }
                      }}
                      onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                        if (!isActive) {
                          e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                        }
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className={"flex md:hidden " + (isPinned ? 'pt-0' : 'pt-2')}>
                <button
                  type="button"
                  aria-label="Toggle menu"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 text-white hover:text-[#FC6315] transition-colors"
                >
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {isMobileMenuOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    )}
                  </svg>
                </button>
              </div>
            </motion.div>

            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  key="mobile-menu"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="md:hidden w-full bg-[#11201B]/95 backdrop-blur-lg border border-white/10 rounded-lg p-6 mb-6 flex flex-col gap-4"
                >
                  {menuItems.map((item) => {
                    const isActive = activeMenu === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveMenu(item.id);
                          setIsMobileMenuOpen(false);
                          if (item.id === 'About') {
                            const el = document.getElementById('about');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          } else if (item.id === 'Services') {
                            const el = document.getElementById('services');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          } else if (item.id === 'Projects') {
                            const el = document.getElementById('projects');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          } else if (item.id === 'Home') {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                        className="brixzon-tanker text-left text-2xl uppercase transition-colors"
                        style={{
                          color: isActive ? '#FC6315' : 'rgba(255, 255, 255, 0.7)',
                        }}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex-1 min-h-[48px] md:min-h-[120px] lg:min-h-[220px]" />

            <div className="w-full max-w-[1420px] mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 lg:gap-12 xl:gap-[120px]">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
                className="w-full max-w-[360px] h-[220px] shrink-0 overflow-hidden rounded-[12px] bg-[#11201B] border border-white/10 relative"
              >
                <img
                  src="/images/ai-hero-card.jpg"
                  alt="Software development showcase"
                  className="w-full h-full object-cover rounded-[12px] select-none pointer-events-none"
                  loading="eager"
                  onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src =
                      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <div className="absolute inset-0 rounded-[12px] pointer-events-none ring-1 ring-inset ring-white/10" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
                className="w-full max-w-[721px] flex flex-col items-start gap-8 lg:gap-[60px] xl:gap-[100px]"
              >
                <div className="flex flex-col items-start gap-[12px] w-full min-h-[220px] sm:min-h-[195px] md:min-h-[210px]">
                  <div className="flex flex-wrap items-center gap-3 w-full">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={'kicker-' + currentSlide}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.35, ease: 'easeOut' as const }}
                        className="brixzon-tanker uppercase text-[16px] sm:text-[18px] leading-[100%] text-[#FC6315] tracking-wide"
                        style={{ color: '#FC6315' }}
                      >
                        {activeSlide.kicker}
                      </motion.span>
                    </AnimatePresence>

                    <div className="flex items-center gap-1.5 ml-auto sm:ml-2">
                      {HERO_SLIDES.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectSlide(idx)}
                          aria-label={'View slide ' + (idx + 1)}
                          className={"h-[3px] rounded-full transition-all duration-300 cursor-pointer " + (
                            idx === currentSlide
                              ? 'w-6 bg-[#FC6315]'
                              : 'w-2.5 bg-white/30 hover:bg-white/60'
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  <h1
                    className="brixzon-tanker uppercase text-[26px] sm:text-[30px] md:text-[34px] leading-[140%] text-[#FEFFFE] tracking-normal"
                    style={{
                      fontFamily: "'Tanker', sans-serif",
                      lineHeight: '140%',
                    }}
                  >
                    {(() => {
                      let runningLength = 0;
                      return activeSlide.headingSegments.map((segment, sIdx) => {
                        const start = runningLength;
                        const end = start + segment.text.length;
                        runningLength = end;

                        if (typedLength <= start) {
                          return null;
                        }

                        const visibleLength = Math.min(typedLength - start, segment.text.length);
                        const visibleText = segment.text.slice(0, visibleLength);

                        return (
                          <span
                            key={sIdx}
                            style={{
                              color: segment.isMuted
                                ? 'rgba(255, 255, 255, 0.58)'
                                : '#FEFFFE',
                            }}
                          >
                            {visibleText}
                          </span>
                        );
                      });
                    })()}

                    <span
                      className={"inline-block w-[3px] h-[0.75em] bg-[#FC6315] ml-1.5 align-middle transition-opacity duration-150 " + (
                        isTypingComplete ? 'animate-pulse opacity-40' : 'opacity-100'
                      )}
                      aria-hidden="true"
                    />
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-[16px]">
                  <HeaderActionButton
                    text="Start a Project"
                    onClick={() => {
                      if (onCollabClick) onCollabClick();
                    }}
                    variant="primary"
                  />

                  <HeaderActionButton
                    text="View Our Work"
                    onClick={() => {
                      if (onProjectsClick) onProjectsClick();
                    }}
                    variant="secondary"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}