'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { FaCookie } from 'react-icons/fa';

export default function Announcement9() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleConsent = (accepted: boolean) => {
        localStorage.setItem('cookie-consent', accepted ? 'accepted' : 'rejected');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 left-6 right-6 z-50 flex items-center justify-center px-4">
            <div className="bg-white/95 text-neutral-900 border border-[#eef0eb] w-full max-w-3xl rounded-2xl px-6 py-5 shadow-2xl backdrop-blur-md">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-start gap-3">
                        <FaCookie className="text-[#064e3b] mt-1 size-6 shrink-0" />
                        <p className="text-neutral-600 text-sm leading-relaxed font-light">
                            We use cookies to improve your browsing experience, personalize
                            content, and understand how our academy platform is used. You can choose
                            to accept or decline. Read more in our{' '}
                            <span className="text-[#064e3b] cursor-pointer underline underline-offset-4 font-semibold">
                                privacy policy
                            </span>
                            .
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                        <Button
                            variant="default"
                            onClick={() => handleConsent(true)}
                            className="cursor-pointer bg-[#064e3b] text-white hover:bg-[#08634c] px-4 py-2 rounded-full font-semibold text-xs shadow-sm transition-all"
                        >
                            Accept all
                        </Button>

                        <button
                            type="button"
                            onClick={() => handleConsent(false)}
                            className="text-neutral-500 border border-neutral-200 hover:bg-neutral-50 px-4 py-2 rounded-full font-semibold text-xs transition-all cursor-pointer"
                        >
                            Reject all
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
