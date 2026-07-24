import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { FaBars, FaXmark } from 'react-icons/fa6';
import Logo from '@/assets/logo';


interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  brandName?: string;
  navLinks?: NavLink[];
  loginLabel?: string;
  onLoginClick?: () => void;
  onCtaClick?: () => void;
}

const defaultLinks: NavLink[] = [
  { label: 'Portal Info', href: '#features' },
  { label: 'Community', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({
  brandName = 'Centennial Academy',
  navLinks = defaultLinks,
  loginLabel = 'Portal Login',
  onLoginClick,
  onCtaClick,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    opened: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 24,
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, y: -20 },
    opened: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled
            ? 'bg-[#fcfbf8]/85 py-3.5 backdrop-blur-xl shadow-sm'
            : 'bg-transparent py-5'
          }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between">
          {/* Logo & Name */}
          <Link
            to="/"
            className="flex items-center gap-3 text-[#064e3b] transition-all active:scale-[0.97]"
          >
            <Logo className="size-8 text-[#064e3b]" />
            <span className="text-lg font-heading font-semibold tracking-wide uppercase">
              {brandName}
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-sm text-neutral-600 hover:text-[#064e3b] font-medium transition-colors group py-1"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#064e3b] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop Portal Login Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onLoginClick}
              className="px-5 py-2 text-sm font-semibold text-neutral-600 hover:text-[#064e3b] transition-all cursor-pointer"
            >
              {loginLabel}
            </button>
            <button
              onClick={onCtaClick}
              className="px-5 py-2 text-sm font-semibold bg-[#064e3b] hover:bg-[#08634c] text-white rounded-full shadow-[0_4px_16px_rgba(6,78,59,0.15)] hover:shadow-[0_4px_24px_rgba(6,78,59,0.25)] transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-lg border border-neutral-200 text-neutral-700 hover:bg-neutral-100 active:scale-95 transition-all"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaXmark className="size-5" /> : <FaBars className="size-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="opened"
            exit="closed"
            className="fixed inset-0 z-30 md:hidden bg-[#fcfbf8] pt-24 pb-8 px-6 flex flex-col justify-between border-b border-[#eef0eb]"
          >
            {/* Drawer Links */}
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map((link) => (
                <motion.a
                  variants={linkVariants}
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-heading font-light text-neutral-700 hover:text-[#064e3b] py-2 border-b border-neutral-100 flex items-center justify-between"
                >
                  {link.label}
                  <span className="text-sm font-serif italic text-neutral-400">→</span>
                </motion.a>
              ))}
            </div>

            {/* Drawer CTA Action buttons */}
            <motion.div variants={linkVariants} className="flex flex-col gap-4 mt-auto">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLoginClick?.();
                }}
                className="w-full py-3.5 text-center text-sm font-semibold border border-neutral-200 rounded-full hover:bg-neutral-50 text-neutral-700 active:scale-[0.97] transition-all"
              >
                {loginLabel}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onCtaClick?.();
                }}
                className="w-full py-3.5 text-center text-sm font-semibold bg-[#064e3b] hover:bg-[#08634c] text-white rounded-full shadow-[0_4px_16px_rgba(6,78,59,0.15)] active:scale-[0.97] transition-all"
              >
                Apply Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
export { Navbar };
