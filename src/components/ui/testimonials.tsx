'use client';

import { motion, type Variants } from 'motion/react';
import { Card, CardContent } from '@/components/base-ui/card';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/base-ui/avatar';
import { ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    text: 'The advanced AP courses and personalized guidance helped my son transition smoothly to Stanford.',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150',
    fallback: 'SJ',
  },
  {
    text: 'Our daughter has grown not just academically, but as a confident, empathetic young leader.',
    name: 'Daniel Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
    fallback: 'DC',
  },
  {
    text: 'Outstanding robotics and coding labs. The students are pushed to do collegiate-level research.',
    name: 'Dr. Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150',
    fallback: 'MV',
  },
  {
    text: 'The smart parent portal makes tracking homework, attendance, and grades completely seamless.',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150',
    fallback: 'ER',
  },
  {
    text: 'They do not teach kids what to think, but how to think. The debate club is world-class.',
    name: 'Robert Lee',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=150',
    fallback: 'RL',
  },
  {
    text: 'A truly inclusive environment where every student is seen, respected, and encouraged to excel.',
    name: 'Clara Thompson',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150',
    fallback: 'CT',
  },
];

export default function Testimonials2() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 18,
      },
    },
  };

  return (
    <section className="bg-[#fcfbf8] px-6 py-24 md:px-12 border-t border-[#eef0eb] relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full bg-green-100/10 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-6xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <span className="bg-[#064e3b]/5 text-[#064e3b] border border-[#064e3b]/10 mb-4 inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider">
            Community Reviews
          </span>
          <h2 className="text-neutral-900 text-4xl sm:text-5xl font-heading font-light tracking-tight">
            Trusted by teams who <span className="italic font-serif text-[#064e3b]">lead people</span>
          </h2>

          <p className="text-neutral-500 mx-auto mt-4 max-w-2xl text-sm sm:text-base font-light leading-relaxed">
            Save hours every week, reduce complexity, and let your academy advisors focus on people — not processes.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={cardVariants}>
              <Card
                className="group border-[#eef0eb] relative z-0 h-full overflow-hidden rounded-3xl border bg-gradient-to-b from-neutral-50 to-white p-1 text-left ring-0 shadow-xs hover:shadow-md transition-all duration-300"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <div className="absolute inset-0 scale-[1.5] bg-[radial-gradient(circle_at_20%_20%,rgba(6,78,59,0.06),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(6,78,59,0.04),transparent_40%)] transition-transform duration-500 group-hover:scale-100" />
                </div>

                <CardContent className="relative z-10 flex h-full flex-col rounded-[22px] bg-white px-5 py-5 shadow-xs">
                  <div className="mb-4 flex items-center gap-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="fill-[#c27803] text-[#c27803] h-4 w-4"
                      />
                    ))}
                  </div>

                  <p className="text-neutral-800 flex-1 text-lg font-light leading-relaxed italic">
                    "{t.text}"
                  </p>

                  <div className="mt-6 flex items-center gap-3 border-t border-neutral-50 pt-4">
                    <Avatar className="h-9 w-9 rounded-full border border-neutral-100 bg-neutral-100">
                      <AvatarImage src={t.avatar} className="object-cover" />
                      <AvatarFallback className="text-xs bg-neutral-200 text-neutral-700 font-semibold">{t.fallback}</AvatarFallback>
                    </Avatar>
                    <span className="text-neutral-900 font-semibold text-sm">{t.name}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-12"
        >
          <a
            href="#"
            className="text-neutral-500 hover:text-[#064e3b] flex items-center justify-center gap-1 text-sm font-semibold underline-offset-4 transition hover:underline"
          >
            See all testimonials
            <ChevronRight className="size-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
export { Testimonials2 as Testimonials };
