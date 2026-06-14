'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import Image from 'next/image';

export function About() {
  const [activeHover, setActiveHover] = useState<'none' | 'teaching' | 'celebration'>('none');
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Our Tutor</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
              Meet Mr. Deepak Gupta
            </h2>
            <p className="text-lg text-muted-foreground mt-6 leading-relaxed">
              With over 40 years of dedicated teaching experience, Mr. Deepak Gupta has been shaping young minds
              and helping students achieve academic excellence. His personalized approach to education ensures
              that every student receives individual attention and guidance.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">M.Sc, B.Ed</h4>
                  <p className="text-sm text-muted-foreground">Qualified & Certified</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">40+ Years</h4>
                  <p className="text-sm text-muted-foreground">Teaching Experience</p>
                </div>
              </motion.div>
            </div>

            <div className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/10">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Classes & Boards
              </h4>
              <div className="flex flex-wrap gap-2 mt-4">
                {['STD I-X', 'ICSE', 'SSC', 'CBSE', 'IGCSE'].map((board) => (
                  <span
                    key={board}
                    className="px-4 py-2 bg-background text-foreground rounded-full text-sm font-medium border border-border"
                  >
                    {board}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Content - Overlapping Collage */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div 
              className="relative h-[480px] md:h-[550px] w-full max-w-md mx-auto flex items-center justify-center"
              style={{ perspective: 1000 }}
            >
              {/* Background glowing gradients */}
              <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

              {/* Teaching Image Card (Landscape) - Positioned Top-Right */}
              <motion.div
                initial={{ opacity: 0, x: 40, y: -20 }}
                whileInView={{ opacity: 0.95, x: 0, y: 0 }}
                viewport={{ once: true }}
                animate={{ 
                  zIndex: activeHover === 'teaching' ? 20 : 10,
                  scale: activeHover === 'teaching' ? 1.06 : 1,
                  rotate: activeHover === 'teaching' ? 1 : -3,
                  rotateX: activeHover === 'teaching' ? -6 : 0,
                  rotateY: activeHover === 'teaching' ? 12 : 0,
                  opacity: activeHover === 'celebration' ? 0.75 : 0.95
                }}
                onHoverStart={() => setActiveHover('teaching')}
                onHoverEnd={() => setActiveHover('none')}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="absolute top-4 right-0 w-[85%] sm:w-[80%] rounded-2xl overflow-hidden shadow-2xl border-4 border-card cursor-pointer bg-card"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/deepak-teaching.jpg"
                    alt="Mr. Deepak Gupta teaching a student"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                    <span className="inline-block bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full w-max mb-1">
                      Personal Mentorship
                    </span>
                    <h4 className="text-white font-bold text-sm sm:text-base">1-on-1 Guidance</h4>
                    <p className="text-white/80 text-xs mt-0.5">Personalized pace and attention</p>
                  </div>
                </div>
              </motion.div>

              {/* Celebration Image Card (Portrait) - Positioned Bottom-Left & Overlapping */}
              <motion.div
                initial={{ opacity: 0, x: -40, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                animate={{ 
                  zIndex: activeHover === 'celebration' ? 20 : 11,
                  scale: activeHover === 'celebration' ? 1.06 : 1,
                  rotate: activeHover === 'celebration' ? -1 : 3,
                  rotateX: activeHover === 'celebration' ? 6 : 0,
                  rotateY: activeHover === 'celebration' ? -12 : 0,
                  opacity: activeHover === 'teaching' ? 0.75 : 1
                }}
                onHoverStart={() => setActiveHover('celebration')}
                onHoverEnd={() => setActiveHover('none')}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="absolute bottom-4 left-0 w-[55%] sm:w-[50%] rounded-2xl overflow-hidden shadow-2xl border-4 border-card cursor-pointer bg-card"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/deepak-celebration.jpg"
                    alt="Mr. Deepak Gupta celebrating success with students"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                    <span className="inline-block bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full w-max mb-1">
                      Small Batches
                    </span>
                    <h4 className="text-white font-bold text-sm sm:text-base">Friendly Atmosphere</h4>
                    <p className="text-white/80 text-xs mt-0.5">3-5 students per batch</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Stats Overlay Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-2 right-[5%] bg-card/90 backdrop-blur-md rounded-2xl shadow-xl border border-border p-4 flex gap-4 z-25"
              >
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-primary">40+</div>
                  <div className="text-[9px] uppercase font-bold tracking-wider text-muted-foreground">Years Exp</div>
                </div>
                <div className="w-px bg-border"></div>
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-primary">3-5</div>
                  <div className="text-[9px] uppercase font-bold tracking-wider text-muted-foreground">Batch Size</div>
                </div>
                <div className="w-px bg-border"></div>
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-primary">100%</div>
                  <div className="text-[9px] uppercase font-bold tracking-wider text-muted-foreground">Success Rate</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
