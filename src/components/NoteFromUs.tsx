import React from 'react';
import { motion } from 'motion/react';
import { Divider } from './Ornaments';
import { useGuestName } from '../guest';
import { WEDDING } from '../weddingConfig';

export const NoteFromUs: React.FC = () => {
  const guestName = useGuestName();

  return (
    <section
      aria-label="Wedding invitation"
      id="note"
      className="relative py-20 sm:py-28 px-8 sm:px-6 flex justify-center bg-transparent"
    >
      <motion.div
        className="relative w-full max-w-xl flex flex-col items-center text-center text-[#1A1A1A]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
      >
        {/* Personalised invitation line */}
        <p className="font-cormorant text-lg sm:text-xl leading-relaxed text-[#2A2A2A]">We cordially invite</p>
        <p className="mt-1 font-cormorant italic font-medium text-[#8C6A2F] text-3xl sm:text-4xl leading-tight">
          {guestName ?? 'you'}
        </p>
        <p className="mt-1 font-cormorant text-lg sm:text-xl leading-relaxed text-[#2A2A2A]">
          to celebrate our special day with us.
        </p>

        <Divider className="my-7" />

        <p className="font-cinzel uppercase tracking-[0.2em] text-sm sm:text-base">Please join us as we</p>

        <p className="mt-5 font-script text-gold-foil text-6xl sm:text-7xl leading-[1.15]">{WEDDING.brideName}</p>
        <p className="font-cinzel uppercase tracking-[0.14em] text-xs sm:text-sm text-[#555]">
          Daughter of {WEDDING.brideParents}
        </p>

        <p className="my-3 font-cormorant italic text-3xl sm:text-4xl leading-none">&amp;</p>

        <p className="font-script text-gold-foil text-6xl sm:text-7xl leading-[1.15]">{WEDDING.groomName}</p>
        <p className="font-cinzel uppercase tracking-[0.14em] text-xs sm:text-sm text-[#555]">
          Son of {WEDDING.groomParents}
        </p>

        <p className="mt-7 font-cormorant text-lg sm:text-xl leading-relaxed text-[#2A2A2A] max-w-md">
          request the honour of your presence on the joyous occasion of our
        </p>
        <p className="mt-1 font-cinzel uppercase tracking-[0.2em] text-base sm:text-lg font-semibold">Wedding Ceremony</p>

        <Divider className="my-7" />

        <p className="font-cinzel tracking-[0.25em] text-base sm:text-lg uppercase">
          {WEDDING.dayName} · {WEDDING.dateShort}
        </p>
        <p className="mt-2 font-cormorant italic text-xl sm:text-2xl text-[#3A3A3A]">
          {WEDDING.venueName}, {WEDDING.venueHall}
        </p>
      </motion.div>
    </section>
  );
};
