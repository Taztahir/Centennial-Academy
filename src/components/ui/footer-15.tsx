import { type ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';
import { FaArrowRight } from 'react-icons/fa6';
import Logo from '@/assets/logo';

export interface Footer15Link {
  label: string;
  href: string;
}

export interface Footer15Column {
  title: string;
  links: Footer15Link[];
}

export interface Footer15Props {
  /** Custom logo mark element */
  logoIcon?: ReactNode;
  brandName?: string;
  /** Short brand description / tagline */
  description?: string;
  /** CTA button label */
  ctaLabel?: string;
  ctaHref?: string;
  /** Navigation columns */
  columns?: Footer15Column[];
  /** Large brand text in the bottom hero section */
  heroBrandName?: string;
  /** Copyright year / text */
  copyrightYear?: string;
}

const schoolColumns: Footer15Column[] = [
  {
    title: 'Programs',
    links: [
      { label: 'AP Courses', href: '#' },
      { label: 'STEAM Robotics', href: '#' },
      { label: 'Creative Arts', href: '#' },
      { label: 'Athletics', href: '#' },
    ],
  },
  {
    title: 'Admissions',
    links: [
      { label: 'How to Apply', href: '#' },
      { label: 'Tuition & Aid', href: '#' },
      { label: 'Portal Sign-in', href: '#' },
      { label: 'Tour Campus', href: '#' },
    ],
  },
  {
    title: 'Campus Life',
    links: [
      { label: 'School Calendar', href: '#' },
      { label: 'Student Clubs', href: '#' },
      { label: 'Dining Services', href: '#' },
      { label: 'Library Portal', href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Parent Gateway', href: '#' },
      { label: 'Help Desk', href: '#' },
      { label: 'Contact Office', href: '#' },
      { label: 'Job Openings', href: '#' },
    ],
  },
];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const navStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.02,
    },
  },
};

const riseItem: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 0.6, bounce: 0 },
  },
};

const linkStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const linkItem: Variants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', duration: 0.4, bounce: 0 },
  },
};

const heroBrandVariant: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 1.1, bounce: 0 },
  },
};

const ctaVariant: Variants = {
  hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 0.5, bounce: 0 },
  },
};

export function Footer15({
  logoIcon,
  brandName = 'Centennial Academy',
  description = 'Empowering the next generation of scholars, researchers, and global citizens through academic rigor and character education.',
  ctaLabel = 'Apply for Admission',
  ctaHref = '#',
  columns = schoolColumns,
  heroBrandName = 'CENTENNIAL',
}: Footer15Props) {
  return (
    <footer className="w-full overflow-hidden rounded-t-[2.5rem] bg-[#f4f5f0] border-t border-[#eef0eb] font-sans antialiased">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="px-6 pt-16 pb-0 sm:px-10 sm:pt-20 lg:px-14 lg:pt-22 xl:px-20"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 lg:flex-row lg:gap-16 xl:gap-20">
          <motion.div
            variants={riseItem}
            className="flex shrink-0 flex-col gap-5 lg:max-w-[280px] xl:max-w-[320px]"
          >
            <div className="flex items-center gap-3">
              <span className="shrink-0 text-[#064e3b]">
                {logoIcon ?? <Logo className="size-8" />}
              </span>
              <span className="text-md font-heading font-semibold text-[#064e3b] uppercase select-none tracking-wider">
                {brandName}
              </span>
            </div>

            <p className="text-sm leading-[1.6] font-light text-neutral-500">
              {description}
            </p>

            <motion.a
              href={ctaHref}
              variants={ctaVariant}
              whileTap={{ scale: 0.96 }}
              className="group mt-1 inline-flex w-fit items-center gap-3 rounded-full bg-[#064e3b] hover:bg-[#08634c] py-1 pr-1.5 pl-6 shadow-sm transition-[background-color,box-shadow] duration-200"
            >
              <span className="text-sm font-semibold text-white">
                {ctaLabel}
              </span>
              <span className="flex size-9 items-center justify-center rounded-full bg-white/10">
                <FaArrowRight className="size-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </motion.a>
          </motion.div>

          <motion.nav
            variants={navStagger}
            aria-label="Footer navigation"
            className="grid w-full max-w-[640px] grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4"
          >
            {columns.map((col) => (
              <motion.div key={col.title} variants={riseItem}>
                <h3 className="text-sm font-heading font-semibold tracking-wider text-[#064e3b] uppercase mb-4">
                  {col.title}
                </h3>
                <motion.ul
                  variants={linkStagger}
                  className="space-y-3"
                >
                  {col.links.map((link) => (
                    <motion.li key={link.label} variants={linkItem}>
                      <a
                        href={link.href}
                        className="inline-block text-sm font-light text-neutral-600 hover:text-[#064e3b] transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ))}
          </motion.nav>
        </div>
      </motion.div>

      <motion.div
        variants={heroBrandVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative flex items-end justify-center overflow-hidden px-4 pt-10 sm:px-6 sm:pt-14 md:pt-20"
      >
        <svg
          className="h-auto w-full translate-y-2 select-none md:translate-y-6 opacity-30"
          viewBox={`0 0 ${Math.max(heroBrandName.length * 90, 400)} 110`}
          preserveAspectRatio="xMidYMid meet"
          aria-label={heroBrandName}
        >
          <text
            x="50%"
            y="100%"
            dominantBaseline="alphabetic"
            textAnchor="middle"
            textLength="95%"
            lengthAdjust="spacing"
            className="fill-neutral-300 font-sans font-extrabold"
            fontSize="155"
          >
            {heroBrandName}
          </text>
        </svg>
      </motion.div>
    </footer>
  );
}
export default Footer15;
