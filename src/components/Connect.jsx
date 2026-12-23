import { motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  WhatsappIcon,
  Linkedin01Icon,
  Github01Icon,
  UpworkIcon,
  MailSend01Icon,
} from '@hugeicons/core-free-icons';
import { Button } from './ui';

export default function Connect() {
  return (
    <section id="contact" className="py-24 md:py-28 bg-dark relative overflow-hidden">
      <div className="max_padd_container relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-[36px] md:text-[64px] font-black text-white tracking-[-0.02em] leading-[1.06]">Let&apos;s work together</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-6 mb-10"
          >
            <div className="flex items-center gap-6 text-accent text-3xl">
              <a aria-label="Email Abdul Samad" href="mailto:samadoye28@gmail.com" className="hover:scale-110 transition-transform">
                <HugeiconsIcon icon={MailSend01Icon} size={32} strokeWidth={2} />
              </a>
              <a aria-label="Chat on WhatsApp" href="https://wa.me/2349023036748" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
                <HugeiconsIcon icon={WhatsappIcon} size={32} strokeWidth={2} />
              </a>
              <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/abdul-samad-oyewole-36b1a635b/" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
                <HugeiconsIcon icon={Linkedin01Icon} size={32} strokeWidth={2} />
              </a>
              <a aria-label="GitHub profile" href="https://github.com/SamTeck01" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
                <HugeiconsIcon icon={Github01Icon} size={32} strokeWidth={2} />
              </a>
              <a aria-label="Upwork profile" href="https://www.upwork.com/freelancers/~01a9e7570a64422593" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
                <HugeiconsIcon icon={UpworkIcon} size={32} strokeWidth={2} />
              </a>
            </div>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl font-inter leading-relaxed">
              Have a project in mind or just want to say hi? <br />
              Feel free to reach out.
            </p>
          </motion.div>

          <Button href="mailto:samadoye28@gmail.com">Hire me</Button>
        </div>
      </div>
    </section>
  );
}
