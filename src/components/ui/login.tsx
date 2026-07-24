import { useState } from 'react';
import { motion, type Variants } from 'motion/react';
import { FaArrowLeft } from 'react-icons/fa6';
import Logo from '@/assets/logo';



interface AuthProps {
    initialMode?: 'login' | 'signup';
    onBackToHome: () => void;
    onToggleMode: (mode: 'login' | 'signup') => void;
}

export default function Auth({ initialMode = 'login', onBackToHome, onToggleMode }: AuthProps) {
    const isLogin = initialMode === 'login';

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring',
                stiffness: 300,
                damping: 24,
            },
        },
    };

    const [role, setRole] = useState<'student' | 'parent' | 'teacher'>('student');

    return (
        <div className="flex min-h-screen w-full flex-col bg-[#fcfbf8] font-sans text-neutral-700 antialiased selection:bg-green-500/20 selection:text-[#064e3b] lg:flex-row">
            {/* Left Image Panel */}
            <div className="relative hidden w-full flex-col justify-end p-4 lg:flex lg:min-h-screen lg:w-1/2">
                {/* Background Image Wrapper */}
                <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-neutral-200 shadow-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200"
                        alt="Modern Academy Campus"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                    {/* Dark Gradient Overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {/* Go Back button */}
                    <button
                        onClick={onBackToHome}
                        className="absolute top-6 left-6 z-20 flex items-center gap-2 rounded-full border border-white/20 bg-white/95 px-4 py-2 text-sm font-semibold text-neutral-800 shadow-sm transition-all hover:scale-105 active:scale-[0.98] cursor-pointer"
                    >
                        <FaArrowLeft className="text-xs text-neutral-700" />
                        Back to School Website
                    </button>

                    {/* Bottom Content within the image */}
                    <div className="absolute right-0 bottom-0 left-0 z-10 flex w-full flex-col items-center justify-center pb-12 text-center px-8">
                        <h1 className="text-3xl font-serif tracking-tight text-balance text-white md:text-4xl lg:text-5xl font-light">
                            Ascend to Excellence
                        </h1>
                        <p className="mt-4 text-neutral-200 max-w-md text-sm font-light leading-relaxed">
                            Welcome to the student and parent gateway of Centennial Academy. Stay connected with classwork, grades, activities, and communication.
                        </p>
                        {/* Pagination Indicators */}
                        <div className="mt-8 flex items-center justify-center gap-2">
                            <div className={`h-1.5 rounded-full transition-all ${isLogin ? 'w-6 bg-white' : 'w-2 bg-white/40'}`}></div>
                            <div className={`h-1.5 rounded-full transition-all ${!isLogin ? 'w-6 bg-white' : 'w-2 bg-white/40'}`}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Form Panel */}
            <div className="flex w-full flex-col items-center justify-center p-6 sm:p-12 lg:w-1/2 relative bg-[#fcfbf8]">
                {/* Back to website button for mobile view */}
                <button
                    onClick={onBackToHome}
                    className="absolute top-6 left-6 lg:hidden flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-50 shadow-sm cursor-pointer animate-fade-in"
                >
                    <FaArrowLeft className="text-xs" />
                    Back
                </button>

                <motion.div
                    key={isLogin ? 'login' : 'signup'}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-[420px]"
                >
                    {/* Logo Crest */}
                    <motion.div variants={itemVariants} className="mb-6 flex justify-center lg:justify-start">
                        <div className="flex items-center gap-3">
                            <Logo className="size-9 text-[#064e3b]" />
                            <span className="text-xs font-heading font-semibold tracking-wider text-neutral-700 uppercase">
                                Centennial Academy
                            </span>
                        </div>
                    </motion.div>

                    {/* Titles */}
                    <motion.div variants={itemVariants} className="mb-8 text-center lg:text-left">
                        <h2 className="text-3xl leading-tight font-serif font-light text-balance text-neutral-900 md:text-[38px]">
                            {isLogin ? (
                                <>
                                    Portal <span className="italic font-light text-[#064e3b]">Login</span>
                                </>
                            ) : (
                                <>
                                    Register <span className="italic font-light text-[#064e3b]">Account</span>
                                </>
                            )}
                        </h2>
                        <p className="text-neutral-500 text-sm mt-2">
                            {isLogin 
                                ? "Enter your academic credentials to access your dashboard"
                                : "Create your credentials to join our unified school platform"
                            }
                        </p>
                    </motion.div>

                    {/* Role Selector (Signup only) */}
                    {!isLogin && (
                        <motion.div variants={itemVariants} className="mb-6">
                            <label className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-2 block">
                                Register As:
                            </label>
                            <div className="grid grid-cols-3 gap-2 bg-neutral-100 p-1 rounded-xl border border-[#eef0eb]">
                                {(['student', 'parent', 'teacher'] as const).map((r) => (
                                    <button
                                        key={r}
                                        type="button"
                                        onClick={() => setRole(r)}
                                        className={`py-2 text-xs font-semibold capitalize rounded-lg transition-all cursor-pointer ${
                                            role === r
                                                ? 'bg-white text-neutral-900 shadow-sm border border-neutral-200/55'
                                                : 'text-neutral-500 hover:text-neutral-800'
                                        }`}
                                    >
                                        {r}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Form */}
                    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                        {/* Name (Signup only) */}
                        {!isLogin && (
                            <motion.div variants={itemVariants} className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="fullName"
                                    className="text-xs font-semibold text-neutral-600"
                                >
                                    Full Name
                                </label>
                                <input
                                    id="fullName"
                                    type="text"
                                    placeholder="Jane Doe"
                                    required
                                    className="w-full rounded-[12px] border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-[#064e3b] focus:ring-1 focus:ring-[#064e3b] focus:outline-none"
                                />
                            </motion.div>
                        )}

                        {/* Email */}
                        <motion.div variants={itemVariants} className="flex flex-col gap-1.5">
                            <label
                                htmlFor="email"
                                className="text-xs font-semibold text-neutral-600"
                            >
                                School Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="name@centennial.edu"
                                required
                                className="w-full rounded-[12px] border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-[#064e3b] focus:ring-1 focus:ring-[#064e3b] focus:outline-none"
                            />
                        </motion.div>

                        {/* Password */}
                        <motion.div variants={itemVariants} className="flex flex-col gap-1.5">
                            <div className="flex justify-between items-center">
                                <label
                                    htmlFor="password"
                                    className="text-xs font-semibold text-neutral-600"
                                >
                                    Password
                                </label>
                                {isLogin && (
                                    <a href="#" className="text-xs font-medium text-[#064e3b] hover:underline">
                                        Forgot Password?
                                    </a>
                                )}
                            </div>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                required
                                className="w-full rounded-[12px] border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-[#064e3b] focus:ring-1 focus:ring-[#064e3b] focus:outline-none"
                            />
                        </motion.div>

                        {/* Submit Button */}
                        <motion.div variants={itemVariants} className="mt-3">
                            <button
                                type="submit"
                                className="w-full rounded-full bg-[#064e3b] hover:bg-[#08634c] py-3.5 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(6,78,59,0.15)] transition-all hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
                            >
                                {isLogin ? 'Log in to Portal' : 'Create Account'}
                            </button>
                        </motion.div>
                    </form>



                    {/* Switch Form Mode Footer */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-8 text-center text-sm text-neutral-500 border-t border-neutral-100 pt-6"
                    >
                        {isLogin ? (
                            <>
                                Don't have an account?{' '}
                                <button 
                                    onClick={() => onToggleMode('signup')}
                                    className="font-semibold hover:underline focus:outline-none ml-1 text-[#064e3b] cursor-pointer"
                                >
                                    Register here
                                </button>
                            </>
                        ) : (
                            <>
                                Already have an account?{' '}
                                <button 
                                    onClick={() => onToggleMode('login')}
                                    className="font-semibold hover:underline focus:outline-none ml-1 text-[#064e3b] cursor-pointer"
                                >
                                    Log in
                                </button>
                            </>
                        )}
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
export { Auth };
