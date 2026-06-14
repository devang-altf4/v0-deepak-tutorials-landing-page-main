'use client';

import { motion } from 'framer-motion';
import { 
  Users, 
  Target, 
  UserCheck, 
  ClipboardCheck, 
  MessageSquare, 
  Home,
  CheckCircle2
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Experienced Tutors',
    description: 'Learn from highly qualified and experienced educators with proven track records.',
  },
  {
    icon: UserCheck,
    title: 'Small Batch Size',
    description: 'Groups of 3 to 5 students per batch ensuring focused and personalized learning.',
  },
  {
    icon: Target,
    title: 'Result Oriented',
    description: 'Our coaching methodology is designed to deliver exceptional academic results.',
  },
  {
    icon: CheckCircle2,
    title: 'Personal Attention',
    description: 'Every student receives individual attention to address their unique learning needs.',
  },
  {
    icon: ClipboardCheck,
    title: 'Weekly Tests',
    description: 'Regular assessments to track progress and identify areas for improvement.',
  },
  {
    icon: MessageSquare,
    title: 'Monthly Feedback',
    description: 'Detailed feedback reports to parents on their child\'s progress and performance.',
  },
  {
    icon: Home,
    title: 'Home Tutoring',
    description: 'Tutors also available at student\'s residence for added convenience.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
};

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
            What Makes Us Special
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Discover the unique advantages of learning with Deepak Tutorials
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className={`group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 ${
                index === features.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div
                className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
              >
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
