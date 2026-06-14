'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export function BookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    standard: '',
    board: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.standard || !formData.board) {
      setStep(1);
      setErrorMessage('Please select Class and Board first.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setStatus('success');
      
      if (data.whatsappUrl) {
        window.open(data.whatsappUrl, '_blank');
      }

      setFormData({
        studentName: '',
        parentName: '',
        phone: '',
        email: '',
        standard: '',
        board: '',
        message: '',
      });
      
      setTimeout(() => {
        setStep(1);
        setStatus('idle');
      }, 3000);

    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to submit. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="book-now" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get Started</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
            Find the Perfect Batch
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Take our 1-minute batch selector quiz to book your free demo class
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Interactive Quiz Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <form 
                onSubmit={handleSubmit} 
                className="bg-background h-full p-6 md:p-10 rounded-3xl border border-border shadow-lg focus-within:border-primary/45 focus-within:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[440px]"
              >
                <div>
                  {/* Progress Indicator */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      <span>Step {step} of 3</span>
                      <span className="text-primary">
                        {step === 1 ? 'Class Selector' : step === 2 ? 'Board Selection' : 'Contact Details'}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div 
                        animate={{ width: step === 1 ? '33.3%' : step === 2 ? '66.6%' : '100%' }}
                        transition={{ duration: 0.3 }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {/* Step 1: Standard */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-5"
                      >
                        <div className="text-left">
                          <h3 className="text-base font-bold text-foreground">Select your child's standard/class:</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">We group students to match specific school grades.</p>
                        </div>
                        
                        <div className="space-y-3.5">
                          <div>
                            <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Primary School (Class I-V)</h4>
                            <div className="grid grid-cols-5 gap-1.5">
                              {['I', 'II', 'III', 'IV', 'V'].map((std) => (
                                <button
                                  key={std}
                                  type="button"
                                  onClick={() => {
                                    setFormData({ ...formData, standard: std });
                                    setStep(2);
                                  }}
                                  className={`py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                                    formData.standard === std
                                      ? 'border-primary bg-primary/10 text-primary shadow-xs'
                                      : 'border-border bg-background hover:border-primary/40 hover:bg-primary/5 text-foreground'
                                  }`}
                                >
                                  Std {std}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Middle School (Class VI-VIII)</h4>
                            <div className="grid grid-cols-3 gap-2">
                              {['VI', 'VII', 'VIII'].map((std) => (
                                <button
                                  key={std}
                                  type="button"
                                  onClick={() => {
                                    setFormData({ ...formData, standard: std });
                                    setStep(2);
                                  }}
                                  className={`py-2.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                                    formData.standard === std
                                      ? 'border-primary bg-primary/10 text-primary shadow-xs'
                                      : 'border-border bg-background hover:border-primary/40 hover:bg-primary/5 text-foreground'
                                  }`}
                                >
                                  Standard {std}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">High School (Class IX-X)</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {['IX', 'X'].map((std) => (
                                <button
                                  key={std}
                                  type="button"
                                  onClick={() => {
                                    setFormData({ ...formData, standard: std });
                                    setStep(2);
                                  }}
                                  className={`py-3 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                                    formData.standard === std
                                      ? 'border-primary bg-primary/10 text-primary shadow-xs'
                                      : 'border-border bg-background hover:border-primary/40 hover:bg-primary/5 text-foreground'
                                  }`}
                                >
                                  Standard {std}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Board */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-5"
                      >
                        <div className="text-left">
                          <h3 className="text-base font-bold text-foreground">Select education board:</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">We separate batches by board to match curriculum patterns.</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3">
                          {[
                            { name: 'ICSE', desc: 'Detailed analytics & concept coverage.' },
                            { name: 'CBSE', desc: 'Concept clarity & national competitive prep.' },
                            { name: 'SSC', desc: 'State curriculum focusing on textbooks.' },
                            { name: 'IGCSE', desc: 'Global standards and application bases.' },
                          ].map((board) => (
                            <button
                              key={board.name}
                              type="button"
                              onClick={() => {
                                setFormData({ ...formData, board: board.name });
                                setStep(3);
                              }}
                              className={`p-3 text-left rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-[90px] ${
                                formData.board === board.name
                                  ? 'border-primary bg-primary/10 text-primary shadow-sm ring-1 ring-primary/30'
                                  : 'border-border bg-background hover:border-primary/40 hover:bg-primary/5 text-foreground'
                              }`}
                            >
                              <span className="font-bold text-sm">{board.name} Board</span>
                              <span className="text-[10px] leading-snug text-muted-foreground mt-0.5">{board.desc}</span>
                            </button>
                          ))}
                        </div>

                        <div className="pt-2 flex justify-start">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="text-[11px] font-bold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                          >
                            ← Back to Class
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Details */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="text-left">
                          <h3 className="text-base font-bold text-foreground">Where should we contact you?</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">We will finalize your free demo slot for Std {formData.standard} ({formData.board}).</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3.5">
                          <div>
                            <label htmlFor="studentName" className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                              Student Name <span className="text-destructive">*</span>
                            </label>
                            <input
                              type="text"
                              id="studentName"
                              name="studentName"
                              value={formData.studentName}
                              onChange={handleChange}
                              required
                              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent transition-all text-xs"
                              placeholder="Child's full name"
                            />
                          </div>

                          <div>
                            <label htmlFor="parentName" className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                              Parent Name <span className="text-destructive">*</span>
                            </label>
                            <input
                              type="text"
                              id="parentName"
                              name="parentName"
                              value={formData.parentName}
                              onChange={handleChange}
                              required
                              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent transition-all text-xs"
                              placeholder="Parent's full name"
                            />
                          </div>

                          <div>
                            <label htmlFor="phone" className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                              Phone Number <span className="text-destructive">*</span>
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent transition-all text-xs"
                              placeholder="Contact phone number"
                            />
                          </div>

                          <div>
                            <label htmlFor="email" className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                              Email Address
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent transition-all text-xs"
                              placeholder="Email address (optional)"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="message" className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                            Additional Message / Weak Areas
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={2}
                            className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent transition-all resize-none text-xs"
                            placeholder="Any specific topic requests or questions..."
                          />
                        </div>

                        <div className="pt-1.5 flex justify-between items-center border-t border-border/60">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="text-[11px] font-bold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                          >
                            ← Back to Board
                          </button>

                          <span className="text-[9px] text-primary font-bold">
                            🎯 Selected: Std {formData.standard} | {formData.board}
                          </span>
                        </div>

                        <div>
                          {status === 'error' && (
                            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-2 text-destructive">
                              <AlertCircle className="w-4 h-4 flex-shrink-0" />
                              <span className="text-[11px]">{errorMessage}</span>
                            </div>
                          )}

                          {status === 'success' && (
                            <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg flex items-center gap-2 text-primary">
                              <CheckCircle className="w-4 h-4 flex-shrink-0" />
                              <span className="text-[11px]">Demo spot claimed! Opening WhatsApp...</span>
                            </div>
                          )}

                          <motion.button
                            type="submit"
                            disabled={status === 'loading'}
                            whileHover={{ scale: status === 'loading' ? 1 : 1.01 }}
                            whileTap={{ scale: status === 'loading' ? 1 : 0.99 }}
                            className="w-full mt-3 bg-primary text-primary-foreground py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-accent disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 shadow-md hover:shadow-lg btn-shimmer"
                          >
                            {status === 'loading' ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Submitting Details...
                              </>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                Claim Free Demo Spot
                              </>
                            )}
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </motion.div>

            {/* Right Column: Benefits Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-primary/5 to-accent/5 p-8 md:p-10 rounded-3xl border border-primary/15 shadow-xl relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
              
              <div>
                <span className="inline-block bg-primary/15 text-primary text-xs font-bold px-3 py-1 rounded-full mb-6">
                  Exclusive Demo Offer
                </span>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  What You Get in Your Free Demo Session
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                  Take the first step toward academic success with our risk-free introductory session.
                </p>

                <div className="space-y-5">
                  {[
                    {
                      title: "45-Min Live Assessment",
                      desc: "An interactive session with Mr. Deepak Gupta to evaluate the student's foundation."
                    },
                    {
                      title: "Strengths & Gaps Analysis",
                      desc: "Locate specific concepts where the student needs focus or reinforcement."
                    },
                    {
                      title: "Personalized Roadmap",
                      desc: "A custom strategy tailored to the student's board (ICSE, CBSE, SSC, IGCSE)."
                    },
                    {
                      title: "No Risk, No Pressure",
                      desc: "Completely free trial. No deposit, and absolutely no obligations."
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{item.title}</h4>
                        <p className="text-muted-foreground text-xs mt-1 leading-normal">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/80">
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold text-xs">DG</span>
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground italic">"Teaching is not about filling a bucket, but lighting a fire. I look forward to working with your child."</p>
                    <p className="text-[11px] font-bold text-foreground mt-1">— Mr. Deepak Gupta, M.Sc, B.Ed</p>
                  </div>
                </div>
                
                {/* Scarcity Banner */}
                <div className="mt-6 bg-accent/10 border border-accent/20 rounded-xl p-3 flex items-center justify-between text-xs text-accent-foreground font-semibold animate-pulse">
                  <span>⚠️ Limited Batches Running</span>
                  <span className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-sm">ONLY 3 SEATS LEFT</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
