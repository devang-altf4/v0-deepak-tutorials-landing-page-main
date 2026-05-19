'use client';

import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import Image from 'next/image';

export function About() {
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

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative max-w-md mx-auto">
              {/* Background decorative elements */}
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform rotate-3 scale-105"></div>
              <div className="absolute inset-0 bg-primary/5 rounded-3xl transform -rotate-2 scale-102"></div>
              
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-card">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wazMoTL1k6TymN43722LiqnGFBxcMl.png"
                  alt="Mr. Deepak Gupta with his students at Deepak Tutorials"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              
              {/* Stats overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-card rounded-2xl shadow-lg border border-border p-4 flex gap-6"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">1000+</div>
                  <div className="text-xs text-muted-foreground">Students</div>
                </div>
                <div className="w-px bg-border"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">95%</div>
                  <div className="text-xs text-muted-foreground">Success</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
