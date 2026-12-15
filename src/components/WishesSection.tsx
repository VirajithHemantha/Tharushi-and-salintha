import React, { useState } from 'react';
import { submitToGoogleSheet } from '../googleSheets';
import { useGuestName } from '../guest';
import { SectionHeading } from './Ornaments';

const MAX_WISH_LENGTH = 1000;

/**
 * Blessings form. Wishes are saved to the Google Sheet only —
 * they are intentionally never displayed on the invitation.
 */
export const WishesSection: React.FC = () => {
  const invitedAs = useGuestName() ?? '';
  const [name, setName] = useState(invitedAs);
  const [wish, setWish] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name');
    if (!wish.trim()) return setError('Please write your wish');

    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('wishes', {
        name: name.trim(),
        wish: wish.trim(),
        invitedAs,
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(true);
      setWish('');
    } catch (err) {
      console.error(err);
      setError('Failed to send your wish. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="wishes" aria-label="Wishes" className="py-20 sm:py-28 px-8 sm:px-6 bg-transparent">
      <div className="mx-auto max-w-xl text-center text-[#1A1A1A]">
        <SectionHeading eyebrow="Blessings" title="Send Your Wishes" className="mb-8" />

        <p className="font-cormorant italic text-xl sm:text-2xl text-[#3A3A3A]">
          Leave a few words of love for the couple
        </p>

        <div className="mt-10 sm:mt-12">
          {submitted ? (
            <div className="mx-auto max-w-sm px-6 py-8 border border-[#A68846]/50 bg-[#FBF8F3]/85 outline outline-1 outline-offset-[6px] outline-[#A68846]/25">
              <p className="font-script text-gold-foil text-5xl leading-[1.2]">Thank you</p>
              <p className="mt-2 font-cormorant italic text-lg text-[#3A3A3A]">Your wishes have been sent to the couple.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 items-center w-full max-w-sm mx-auto">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                disabled={isSubmitting}
                className="w-full bg-transparent border-b border-[#A68846] text-center text-[#1A1A1A] pb-2 font-cormorant italic text-xl focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[#1A1A1A]/40"
              />
              <textarea
                value={wish}
                onChange={(e) => setWish(e.target.value.slice(0, MAX_WISH_LENGTH))}
                placeholder="Your wishes…"
                aria-label="Your wishes"
                rows={4}
                disabled={isSubmitting}
                className="w-full bg-[#FBF8F3]/70 border border-[#A68846]/60 text-[#1A1A1A] p-3 font-cormorant italic text-lg focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[#1A1A1A]/40 resize-none"
              />
              {error && <p className="-mt-3 font-cormorant italic text-base text-[#9B2C2C]">{error}</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 font-cinzel text-xs sm:text-sm uppercase tracking-[0.3em] bg-[#1A1A1A] text-[#F3E7C9] border border-[#1A1A1A] hover:bg-[#A68846] hover:border-[#A68846] hover:text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? 'Sending…' : 'Send Wishes'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
