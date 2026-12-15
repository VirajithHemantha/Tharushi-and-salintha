import React from 'react';
import { motion } from 'motion/react';
import { SectionHeading, Divider } from './Ornaments';
import { WEDDING } from '../weddingConfig';

export const Celebration: React.FC = () => {
  return (
    <section aria-label="Celebration details" id="celebration" className="relative py-20 sm:py-28 px-8 sm:px-6 bg-transparent">
      <div className="relative mx-auto max-w-xl text-center">
        <SectionHeading eyebrow="When & where" title="The Celebration" className="mb-10 sm:mb-12" />

        <motion.div
          className="flex flex-col items-center text-[#1A1A1A]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <p className="font-cormorant italic text-2xl sm:text-3xl">{WEDDING.dayName}</p>
          <p className="mt-1 font-cinzel tracking-[0.2em] text-base sm:text-lg">{WEDDING.dateLong}</p>
          <p className="mt-3 font-cormorant text-xl sm:text-2xl text-[#3A3A3A]">{WEDDING.timeRange}</p>

          <Divider className="my-6" />

          <p className="font-cinzel uppercase tracking-[0.2em] text-base sm:text-lg">{WEDDING.venueName}</p>
          <p className="mt-1 font-cormorant italic text-xl sm:text-2xl text-[#3A3A3A]">{WEDDING.venueHall}</p>
          <p className="mt-4 font-cormorant italic text-lg text-[#8C6A2F]">Poruwa ceremony at {WEDDING.poruwaTime}</p>

          <a
            href={WEDDING.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block px-9 py-3 border border-[#A68846] text-[#1A1A1A] font-cinzel text-xs sm:text-sm uppercase tracking-[0.3em] bg-[#FBF8F3]/80 hover:bg-[#1A1A1A] hover:text-[#F3E7C9] transition-colors duration-300"
          >
            View Map
          </a>
        </motion.div>
      </div>
    </section>
  );
};
