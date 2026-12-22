import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import mypics from '../assets/samteck picture.jpg';
import resume from '../assets/Abdul-Samad-Oyewole-Resume.pdf';
import { HugeiconsIcon } from '@hugeicons/react';
import { AiChat02Icon, Download04Icon } from '@hugeicons/core-free-icons';

export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden bg-dark">
            <div className="max_padd_container w-full grid lg:grid-cols-[1.2fr,0.8fr] gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    className="z-10"
                    variants={containerVariants}
                    initial={false}
                    animate="visible"
                >
                    <motion.h1 variants={itemVariants} className="text-[36px] md:text-[64px] lg:text-[60px] xl:text-[78px] font-black text-white leading-[1.12] mb-8 tracking-tighter">
                        PREMIUM WEBSITES <br />
                        & APPS THAT 🔥GROW <br />
                        YOUR BUSINESS
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-white/60 text-base md:text-lg max-w-xl mb-12 font-inter leading-relaxed">
                        I&apos;m Abdul Samad, a full-stack developer and technical founder. I build digital products that feel premium: websites, stores, dashboards and AI tools with the detail, speed and motion of a top brand. Tell me what you need and I&apos;ll send a plan and quote.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-wrap gap-6 items-center mb-16">
                        <Link to="/#contact" className="px-10 py-3 md:py-4 bg-accent text-dark font-black rounded-full hover:bg-white transition-all duration-300 flex items-center gap-4 group shadow-[0_0_30px_rgba(195,255,46,0.1)]">
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-dark flexCenter transition-transform group-hover:rotate-12">
                                <HugeiconsIcon icon={AiChat02Icon} size={22} color="#C3FF2E" strokeWidth={2.5} />
                            </div>
                            <span className="text-sm md:text-base uppercase tracking-widest">Let&apos;s Talk</span>
                        </Link>
                        <a href={resume} download className="px-10 py-3 md:py-4 border-2 border-white/20 text-white font-black rounded-full hover:border-white transition-all duration-300 flex items-center gap-4 group">
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flexCenter transition-transform group-hover:rotate-12">
                                <HugeiconsIcon icon={Download04Icon} size={22} color="#080808" strokeWidth={2.5} />
                            </div>
                            <span className="text-sm md:text-base uppercase tracking-widest">Download CV</span>
                        </a>
                    </motion.div>

                    <motion.div variants={itemVariants} className="">
                        <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                            Currently
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-[11px] font-black uppercase tracking-widest">
                                Open to Freelance &amp; Full-time
                            </span>
                            <span className="px-4 py-2 rounded-full border border-white/10 text-white/70 text-[11px] font-black uppercase tracking-widest">
                                Founder &amp; CTO &middot; Tiqra
                            </span>
                            <span className="px-4 py-2 rounded-full border border-white/10 text-white/70 text-[11px] font-black uppercase tracking-widest">
                                Frontend Lead &middot; Food Bridge
                            </span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Image / Blob */}
                <motion.div
                    className="relative isolate flex justify-center lg:justify-end"
                    initial={false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    {/* Specific purple blob from template */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-purple/20 blur-[100px] rounded-full -z-10"></div>

                    <div className="relative w-full max-w-[480px]">
                        {/* The actual sharp purple shape from template */}
                        <div className="absolute -bottom-6 -right-6 w-full h-full bg-purple rounded-[40px] rotate-3 -z-10 opacity-90"></div>

                        <div className="rounded-[40px] overflow-hidden border-[12px] border-dark relative bg-dark">
                            <img src={mypics} alt="Abdul Samad" className="w-full grayscale brightness-110 contrast-110" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
