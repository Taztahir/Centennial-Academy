import { motion, type Variants } from 'motion/react';
import { Card, CardContent } from '@/components/base-ui/card';

import {
    HiSignal,
    HiUsers,
    HiChartBar,
    HiArrowTrendingUp,
    HiClock,
    HiExclamationTriangle,
} from 'react-icons/hi2';

export default function Features4() {
    const sectionVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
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
        <section className="flex w-full flex-col bg-[#fcfbf8] text-neutral-800 items-center justify-center px-6 py-24 border-t border-[#eef0eb] relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-green-100/10 blur-[120px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center text-center max-w-2xl mb-16 relative z-10"
            >
                <span className="bg-[#064e3b]/5 text-[#064e3b] border border-[#064e3b]/10 mb-4 inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase">
                    Interactive Learning
                </span>
                <h2 className="text-neutral-900 text-center text-4xl sm:text-5xl font-heading font-light tracking-tight">
                    Smart Academics, <span className="italic font-serif text-[#064e3b]">Connected Portals</span>
                </h2>
                <p className="text-neutral-500 mt-4 text-sm sm:text-base font-light leading-relaxed">
                    Monitor live learning progress, explore customized student paths, and track academic growth indices in real time through our unified school dashboard.
                </p>
            </motion.div>

            <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="grid w-full max-w-6xl items-stretch gap-8 md:grid-cols-3 relative z-10"
            >
                {/* Attendance & Activity */}
                <motion.div variants={cardVariants}>
                    <Card className="bg-white border border-[#eef0eb] flex h-full flex-col rounded-3xl p-0 hover:border-[#064e3b]/20 hover:shadow-lg transition-all duration-300 group">
                        <CardContent className="flex h-full flex-col gap-8 p-6">
                            <div className="text-center">
                                <h3 className="text-neutral-900 text-2xl font-serif font-light mb-2">
                                    Campus Activity Stream
                                </h3>
                                <p className="text-neutral-500 text-xs leading-relaxed font-light">
                                    Check real-time class attendance, library check-ins, and student lab activities through instant updates.
                                </p>
                            </div>

                            <div className="bg-[#fcfbf8] border border-[#eef0eb] flex min-h-[350px] flex-col justify-between rounded-2xl p-4 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <span className="text-neutral-500 flex items-center gap-1.5 text-xs font-medium">
                                        <HiSignal className="text-[#064e3b] h-4 w-4" />
                                        Active Classes
                                    </span>
                                    <span className="text-[#064e3b] text-[10px] font-semibold uppercase tracking-wider">● live tracking</span>
                                </div>

                                <div className="flex items-end justify-between">
                                    <div className="text-neutral-900 text-4xl font-semibold">
                                        1,432
                                    </div>
                                    <div className="text-[#064e3b] text-sm font-medium">+9.4% today</div>
                                </div>

                                <div className="flex h-24 items-end gap-2">
                                    {[40, 60, 35, 80, 55, 90, 70].map((h, i) => (
                                        <div
                                            key={i}
                                            className="bg-[#064e3b]/80 w-full rounded-md group-hover:bg-[#064e3b] transition-all duration-300"
                                            style={{ height: `${h}%` }}
                                        />
                                    ))}
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div className="bg-white border border-[#eef0eb] rounded-lg p-3">
                                        <div className="text-neutral-500 flex items-center gap-1 text-[10px] font-medium">
                                            <HiClock className="h-3 w-3" />
                                            Avg. Grade
                                        </div>
                                        <div className="text-[#064e3b] text-md font-bold mt-0.5">
                                            A- (88%)
                                        </div>
                                    </div>
                                    <div className="bg-white border border-[#eef0eb] rounded-lg p-3">
                                        <div className="text-neutral-500 flex items-center gap-1 text-[10px] font-medium">
                                            <HiExclamationTriangle className="h-3 w-3" />
                                            Absenteeism
                                        </div>
                                        <div className="text-emerald-700 text-md font-bold mt-0.5">
                                            -1.2%
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Personalized Paths */}
                <motion.div variants={cardVariants}>
                    <Card className="bg-white border border-[#eef0eb] flex h-full flex-col rounded-3xl p-0 hover:border-[#064e3b]/20 hover:shadow-lg transition-all duration-300 group">
                        <CardContent className="flex h-full flex-col gap-8 p-6">
                            <div className="text-center">
                                <h3 className="text-neutral-900 text-2xl font-serif font-light mb-2">
                                    Course Focus Groups
                                </h3>
                                <p className="text-neutral-500 text-xs leading-relaxed font-light">
                                    Review student performance distributions across key subjects to customize teaching speed and tutoring.
                                </p>
                            </div>

                            <div className="bg-[#fcfbf8] border border-[#eef0eb] flex min-h-[350px] flex-col justify-between rounded-2xl p-4 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <span className="text-neutral-500 flex items-center gap-1.5 text-xs font-medium">
                                        <HiUsers className="text-[#064e3b] h-4 w-4" />
                                        Active Classes
                                    </span>
                                    <span className="text-neutral-500 text-xs font-medium">16 subjects</span>
                                </div>

                                <div className="flex items-center justify-center">
                                    <div className="border-neutral-100 relative flex h-28 w-28 items-center justify-center rounded-full border-8">
                                        <div className="border-[#064e3b] absolute h-full w-full rotate-45 rounded-full border-8 border-t-transparent group-hover:rotate-[225deg] transition-transform duration-1000 ease-out" />
                                        <span className="text-neutral-900 text-xl font-bold">
                                            85%
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {[
                                        { name: 'Honors Track', value: 45 },
                                        { name: 'AP Course Enrollment', value: 32 },
                                        { name: 'Co-curricular Active', value: 78 },
                                    ].map((item, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center justify-between text-xs"
                                        >
                                            <span className="text-neutral-500 font-medium">{item.name}</span>
                                            <span className="text-neutral-900 font-semibold">
                                                {item.value}%
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-2">
                                    <div className="bg-[#064e3b] h-2 flex-1 rounded-full" />
                                    <div className="bg-[#064e3b]/60 h-2 flex-1 rounded-full" />
                                    <div className="bg-[#064e3b]/30 h-2 flex-1 rounded-full" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Academic Growth */}
                <motion.div variants={cardVariants}>
                    <Card className="bg-white border border-[#eef0eb] flex h-full flex-col rounded-3xl p-0 hover:border-[#064e3b]/20 hover:shadow-lg transition-all duration-300 group">
                        <CardContent className="flex h-full flex-col gap-8 p-6">
                            <div className="text-center">
                                <h3 className="text-neutral-900 text-2xl font-serif font-light mb-2">
                                    School Performance Score
                                </h3>
                                <p className="text-neutral-500 text-xs leading-relaxed font-light">
                                    Track the collective academic growth of grades across science, humanities, and arts over each term.
                                </p>
                            </div>

                            <div className="bg-[#fcfbf8] border border-[#eef0eb] flex min-h-[350px] flex-col justify-between rounded-2xl p-4 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <span className="text-neutral-500 flex items-center gap-1.5 text-xs font-medium">
                                        <HiChartBar className="text-[#064e3b] h-4 w-4" />
                                        Growth Index
                                    </span>
                                    <span className="text-[#064e3b] border border-[#eef0eb] bg-white rounded-full px-2 py-0.5 text-xs font-semibold">
                                        +4.8% termly
                                    </span>
                                </div>

                                <div className="text-neutral-900 text-5xl font-semibold">92</div>

                                <div className="space-y-4">
                                    {[
                                        { label: 'STEM Sciences', value: 89 },
                                        { label: 'Humanities & History', value: 78 },
                                        { label: 'Creative Arts & Music', value: 84 },
                                    ].map((item, i) => (
                                        <div key={i} className="space-y-1">
                                            <div className="text-neutral-500 flex justify-between text-xs font-medium">
                                                <span>{item.label}</span>
                                                <span>{item.value}%</span>
                                            </div>
                                            <div className="bg-neutral-200/60 h-2 w-full rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.value}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, ease: 'easeOut' }}
                                                    className="bg-[#064e3b] h-2 rounded-full"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white flex justify-between rounded-lg p-3 text-xs border border-[#eef0eb]">
                                    <span className="text-neutral-500 flex items-center gap-1 font-medium">
                                        <HiArrowTrendingUp className="h-4 w-4" />
                                        Overall Trend
                                    </span>
                                    <span className="text-emerald-700 font-bold">Accelerating</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>
        </section>
    );
}
