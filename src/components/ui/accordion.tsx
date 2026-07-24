import React from 'react';
import { motion } from 'motion/react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/base-ui/accordion';
import { FaPlus, FaMinus } from 'react-icons/fa';
import { cn } from '@/lib/utils';

export interface FaqItem {
    id: string;
    question: string;
    answer: string;
    date?: string;
}

export interface Faq1Props {
    badge?: string;
    title: React.ReactNode;
    faqs: FaqItem[];
    footerText?: string;
    footerLinkText?: string;
    footerLinkHref?: string;
    className?: string;
}

export function Faq1({
    badge,
    title,
    faqs,
    className,
}: Faq1Props) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className={cn('mx-auto w-full max-w-4xl px-6 py-20 bg-[#fcfbf8]', className)}
        >
            <div className="mb-16 flex flex-col items-center text-center">
                {badge && (
                    <span className="bg-[#064e3b]/5 text-[#064e3b] border border-[#064e3b]/10 mb-4 inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider">
                        {badge}
                    </span>
                )}
                <h2 className="text-neutral-900 max-w-2xl text-4xl sm:text-5xl font-heading font-light tracking-tight">
                    {title}
                </h2>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-3">
                {faqs.map((faq) => (
                    <AccordionItem
                        key={faq.id}
                        value={faq.id}
                        className="bg-white border border-[#eef0eb] rounded-2xl px-6 hover:border-[#064e3b]/15 hover:shadow-sm transition-all"
                    >
                        <AccordionTrigger className="group flex items-center py-5 hover:no-underline select-none">
                            <span className="text-neutral-700 group-hover:text-[#064e3b] pr-4 text-left text-base font-semibold transition-colors">
                                {faq.question}
                            </span>
                            <div className="text-neutral-400 group-hover:text-[#064e3b] ml-auto flex shrink-0 items-center justify-center transition-colors">
                                <FaPlus className="block h-4 w-4 group-data-[state=open]:hidden" />
                                <FaMinus className="hidden h-4 w-4 group-data-[state=open]:block" />
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-0 pb-5">
                            <p className="text-neutral-500 text-sm leading-relaxed md:text-base font-light">
                                {faq.answer}
                            </p>
                            {faq.date && (
                                <div className="text-neutral-400 mt-4 text-[10px] font-semibold uppercase tracking-wider">
                                    {faq.date}
                                </div>
                            )}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </motion.section>
    );
}

export default Faq1;
