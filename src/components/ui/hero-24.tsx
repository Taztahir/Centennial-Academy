import { motion, type Variants } from 'motion/react';
import { FaAward, FaCalendarDays, FaBookOpen } from 'react-icons/fa6';

interface NavLink {
  label: string;
  href: string;
}

interface Hero24Props {
  brandName?: string;
  navLinks?: NavLink[];
  headingLine1?: string;
  headingLine2Prefix?: string;
  headingHighlight?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  loginLabel?: string;
  loginHref?: string;
  backgroundImage?: string;
  onLoginClick?: () => void;
  onPrimaryCtaClick?: () => void;
}

export default function Hero24({
  headingLine1 = 'Empowering Scholars',
  headingLine2Prefix = 'Shaping Tomorrow\'s',
  headingHighlight = 'Leaders',
  description = 'Centennial Academy combines collegiate-level STEAM curriculum with personalized support to nurture intellectual curiosity, critical thinking, and global responsibility.',
  primaryCtaLabel = 'Apply Now',
  onPrimaryCtaClick,
}: Hero24Props) {
  // Fade/slide variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
  };

  // Mock student data for portal preview
  const classes = [
    { name: 'AP Physics C', time: '08:30 AM', room: 'Lab 402' },
    { name: 'Honors Calculus BC', time: '10:15 AM', room: 'Room 108' },
    { name: 'AP English Literature', time: '01:00 PM', room: 'Hall B' },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fcfbf8] pt-28 pb-16 flex items-center">
      {/* Background Animated Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -25, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-green-100/40 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-amber-100/30 blur-[120px]"
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #9ca3af 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column - Copy & CTA */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#064e3b]/10 bg-[#064e3b]/5 text-[#064e3b] text-xs font-semibold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#064e3b]"></span>
              </span>
              Centennial Academy of Excellence
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-neutral-900 text-5xl sm:text-6xl xl:text-7xl font-heading font-light tracking-tight leading-[1.05]"
          >
            {headingLine1} <br />
            <span className="font-serif italic font-light text-[#064e3b]">{headingLine2Prefix}</span> <br />
            <span className="font-semibold text-neutral-900">{headingHighlight}</span>.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-neutral-600 text-md sm:text-lg leading-relaxed max-w-xl font-light"
          >
            {description}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={onPrimaryCtaClick}
              className="px-8 py-4 bg-[#064e3b] hover:bg-[#08634c] text-white font-semibold text-center rounded-full shadow-[0_8px_24px_rgba(6,78,59,0.15)] hover:shadow-[0_8px_32px_rgba(6,78,59,0.25)] transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
            >
              {primaryCtaLabel}
            </button>
            <a
              href="#features"
              className="px-8 py-4 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-800 font-semibold text-center rounded-full backdrop-blur-sm transition-all hover:scale-[1.03] active:scale-[0.97]"
            >
              Explore Portal
            </a>
          </motion.div>


        </motion.div>

        {/* Right Column - Student Portal Mockup Cards */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-center h-[520px] lg:h-auto select-none mt-10 lg:mt-0">
          {/* Main Card (Profile) */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.4 }}
            whileHover={{ y: -8, rotate: -1, transition: { duration: 0.2 } }}
            className="relative z-10 w-full max-w-[340px] bg-white border border-[#eef0eb] rounded-[28px] p-6 shadow-2xl"
          >
            <div className="flex items-center gap-4 border-b border-neutral-100 pb-4 mb-4">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150"
                alt="Student Profile"
                className="size-12 rounded-2xl object-cover border border-neutral-100"
              />
              <div>
                <h4 className="text-neutral-900 font-semibold text-sm">Elena Rostova</h4>
                <p className="text-[#064e3b] text-xs font-semibold">Grade 11 Honors</p>
              </div>
            </div>

            {/* GPA Widget */}
            <div className="flex items-center justify-between bg-[#fcfbf8] border border-[#eef0eb] p-4 rounded-2xl mb-4">
              <span className="text-neutral-500 text-xs flex items-center gap-1.5 font-medium">
                <FaAward className="text-amber-500" /> Current Term GPA
              </span>
              <span className="text-[#064e3b] font-bold text-lg">4.82</span>
            </div>

            {/* Timetable schedule list */}
            <div className="space-y-3">
              <div className="text-neutral-400 text-[10px] font-bold tracking-wider uppercase mb-1">Today's Schedule</div>
              {classes.map((cls, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <FaBookOpen className="text-neutral-400 size-3" />
                    <div>
                      <p className="text-neutral-800 font-semibold">{cls.name}</p>
                      <p className="text-[10px] text-neutral-400 font-light">{cls.room}</p>
                    </div>
                  </div>
                  <span className="text-neutral-500 text-[10px] bg-[#fcfbf8] px-2 py-0.5 rounded border border-[#eef0eb]">{cls.time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Secondary Floating Card (Calendar Alert) */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 16, delay: 0.6 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="absolute top-20 left-4 sm:left-12 lg:-left-12 z-20 w-[240px] bg-white border border-[#eef0eb] rounded-2xl p-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-green-500/10 flex items-center justify-center text-[#064e3b]">
                <FaCalendarDays className="size-4" />
              </div>
              <div>
                <p className="text-neutral-800 font-semibold text-xs">Robotics Lab Session</p>
                <p className="text-[10px] text-neutral-500 font-light">AP Engineering Lab • 03:30 PM</p>
              </div>
            </div>
          </motion.div>

          {/* Tertiary Floating Card (Stats Widget) */}
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 90, damping: 18, delay: 0.8 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="absolute bottom-16 right-4 sm:right-12 lg:-right-6 z-20 w-[180px] bg-emerald-50/90 border border-emerald-100 rounded-2xl p-4 shadow-xl"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-[#064e3b] font-bold uppercase tracking-wider">Attendance</span>
              <span className="text-xs text-neutral-800 font-bold">98.4%</span>
            </div>
            <div className="h-1.5 w-full bg-neutral-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#064e3b] rounded-full" style={{ width: '98%' }} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
export { Hero24 };
