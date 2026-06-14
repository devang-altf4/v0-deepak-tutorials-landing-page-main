'use client';

import { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { GraduationCap, Users, Award, ArrowRight, RotateCcw } from 'lucide-react';
import Image from 'next/image';

const cardData = [
  {
    title: 'Success is a Tradition',
    subtitle: 'Established 1986 in Mumbai',
    img: 'stats',
    sticker: '🏆 Academic Records'
  },
  {
    title: 'Small Batch Attention',
    subtitle: 'Groups of 3 to 5 students',
    img: '/deepak-celebration.jpg',
    aspect: 'aspect-[3/4]',
    sticker: '🎉 Batch Celebrations'
  },
  {
    title: 'Personal Home Tutoring',
    subtitle: '1-on-1 focus and guidance',
    img: '/deepak-teaching.jpg',
    aspect: 'aspect-[4/3]',
    sticker: '📌 Live Session'
  }
];

function DragCard({ 
  card, 
  index, 
  total, 
  onSwipe, 
  isActive 
}: { 
  card: typeof cardData[0], 
  index: number, 
  total: number, 
  onSwipe: () => void, 
  isActive: boolean 
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0.5, 1, 1, 1, 0.5]);

  const handleDragEnd = (_event: any, info: any) => {
    if (Math.abs(info.offset.x) > 120) {
      onSwipe();
    }
  };

  const scale = 1 - (total - 1 - index) * 0.05;
  const yOffset = (total - 1 - index) * 12;
  const rotateOffset = (index === 0) ? -3 : (index === 1) ? 3 : -1;

  return (
    <motion.div
      style={{
        x: isActive ? x : 0,
        rotate: isActive ? rotate : rotateOffset,
        opacity: opacity,
        y: yOffset,
        scale: scale,
        cursor: isActive ? 'grab' : 'default',
      }}
      drag={isActive ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`absolute w-full max-w-[310px] bg-white p-4 pb-6 rounded-2xl shadow-2xl border border-slate-100 select-none origin-bottom`}
    >
      {/* Tape Graphic */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-yellow-100/40 border border-yellow-200/20 backdrop-blur-xs transform rotate-1 shadow-xs z-30 pointer-events-none" />

      {card.img === 'stats' ? (
        <div className="bg-slate-50/50 border border-slate-100 rounded-lg p-4 h-[240px] flex flex-col justify-between">
          <div className="text-center bg-primary/10 border border-primary/25 rounded-md py-1 px-2 mb-2">
            <span className="text-[10px] font-bold text-primary tracking-wider uppercase">Traditional Excellence</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 flex-1 items-center">
            <div className="text-center p-2 bg-white rounded-md border border-slate-100 shadow-xs">
              <div className="text-lg font-bold text-primary">40+</div>
              <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight">Years Exp</div>
            </div>
            <div className="text-center p-2 bg-white rounded-md border border-slate-100 shadow-xs">
              <div className="text-lg font-bold text-primary">3-5</div>
              <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight">Batch Size</div>
            </div>
            <div className="text-center p-2 bg-white rounded-md border border-slate-100 shadow-xs">
              <div className="text-lg font-bold text-primary">100%</div>
              <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight">Success</div>
            </div>
            <div className="text-center p-2 bg-white rounded-md border border-slate-100 shadow-xs">
              <div className="text-lg font-bold text-primary">M.Sc</div>
              <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight">B.Ed Qual</div>
            </div>
          </div>
        </div>
      ) : (
        <div className={`relative ${card.aspect} w-full overflow-hidden bg-slate-100 rounded-lg border border-slate-200`}>
          <Image
            src={card.img}
            alt={card.title}
            fill
            sizes="300px"
            className="object-cover pointer-events-none"
            priority={index === total - 1}
          />
          <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-white text-[9px] font-bold px-2 py-0.5 rounded-full z-10">
            {card.sticker}
          </div>
        </div>
      )}

      {/* Polaroid Handwritten Title */}
      <div className="mt-4 text-center">
        <h4 className="font-handwritten text-2xl text-slate-800 tracking-tight leading-tight select-none">
          {card.title}
        </h4>
        <p className="font-handwritten text-sm text-slate-500 mt-1 select-none leading-none">
          {card.subtitle}
        </p>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const [deck, setDeck] = useState([0, 1, 2]);

  const handleSwipe = (swipedIndex: number) => {
    setDeck((prev) => {
      const filtered = prev.filter((idx) => idx !== swipedIndex);
      return [swipedIndex, ...filtered];
    });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-background via-background to-card/10">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column - Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Admission Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-primary">Admission in Progress</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance"
            >
              Excellence in Education
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Since 40 Years</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 text-pretty"
            >
              Personalized home tuition for STD I-X across ICSE, SSC, CBSE & IGCSE boards.
              Small batches of 3-5 students for focused, result-oriented learning.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-10"
            >
              <a
                href="#book-now"
                className="group flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl btn-shimmer"
              >
                Book Free Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/919969024201"
                target="_blank"
                className="flex items-center gap-2 bg-card border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary/5 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
            </motion.div>

            {/* Mobile-only Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 mt-16 max-w-xl mx-auto lg:hidden"
            >
              {[
                { icon: Award, value: '40+', label: 'Years Exp' },
                { icon: Users, value: '3-5', label: 'Batch Size' },
                { icon: GraduationCap, value: '4', label: 'Boards' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className="bg-card border border-border rounded-xl p-3 shadow-xs text-center"
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-1.5" />
                  <div className="text-xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-[10px] text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Polaroid Swiper Deck (Desktop Only) */}
          <div className="lg:col-span-5 hidden lg:flex flex-col items-center justify-center relative min-h-[460px] select-none">
            {/* Swiping Indicator */}
            <div className="absolute top-0 bg-card/85 backdrop-blur-md border border-border px-3 py-1.5 rounded-full shadow-md text-[10px] font-bold text-muted-foreground flex items-center gap-1.5 animate-bounce z-40">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              👈 Drag or Swipe Cards to Browse
            </div>

            {/* Cards stack */}
            <div className="relative w-full max-w-[310px] h-[340px] flex items-center justify-center">
              {deck.map((cardIndex, i) => (
                <DragCard
                  key={cardIndex}
                  card={cardData[cardIndex]}
                  index={i}
                  total={deck.length}
                  onSwipe={() => handleSwipe(cardIndex)}
                  isActive={i === deck.length - 1}
                />
              ))}
            </div>

            {/* Reset Deck Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDeck([0, 1, 2])}
              className="mt-6 flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground hover:text-primary transition-colors border border-border hover:border-primary/20 bg-card/80 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Deck
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
