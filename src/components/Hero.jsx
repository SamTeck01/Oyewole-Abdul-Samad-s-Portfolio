import { motion } from 'framer-motion';
import mypics from '../assets/samteck picture.jpg';
import { Button } from './ui';
import { whatsapp } from '../data/services';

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
                    <motion.h1 variants={itemVariants} className="whitespace-nowrap text-[min(11.6vw,56px)] sm:text-[72px] md:text-[96px] lg:text-[70px] xl:text-[88px] 2xl:text-[100px] font-black text-white leading-[0.98] mb-8 tracking-[-0.05em]">
                        PREMIUM SITES <br />
                        & APPS THAT <br />
                        🔥GROW YOUR <br />
                        BUSINESS
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-white/80 text-lg md:text-2xl max-w-xl mb-10 leading-snug">
                        I&apos;m Abdul Samad. I design and build websites, stores and apps with the detail, speed and motion of a top brand.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
                        <Button to="/work">See my work</Button>
                        <Button href={whatsapp("Hi Abdul Samad, I'd like to talk about a project.")} tone="lineLight" arrow={false}>Let&apos;s talk</Button>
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
