import React, { useEffect, useState } from 'react';
import { WEDDING } from '../weddingConfig';
import { PREFIXES, Prefix, buildDisplayName, buildGreeting, buildInviteLink } from '../guest';

interface Generated {
  displayName: string;
  link: string;
}

function buildMessage({ displayName, link }: Generated): string {
  return `${buildGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groomName} & ${WEDDING.brideName}`;
}

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for browsers/contexts without the async clipboard API.
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(area);
  if (!ok) throw new Error('Copy failed');
}

export const AdminPage: React.FC = () => {
  const [prefix, setPrefix] = useState<Prefix>(PREFIXES[0]);
  const [name, setName] = useState('');
  const [generated, setGenerated] = useState<Generated | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const previewName = buildDisplayName(prefix, name);

  const handleGenerate = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!previewName) return;
    setGenerated({
      displayName: previewName,
      link: buildInviteLink(window.location.origin, previewName),
    });
  };

  const handleCopy = async (text: string, success: string) => {
    try {
      await copyText(text);
      setToast(success);
    } catch {
      setToast('Could not copy. Please copy manually.');
    }
  };

  // The generated result goes stale once the inputs change.
  const isStale = !!generated && generated.displayName !== previewName;
  const canCopy = !!generated && !isStale;

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center p-6 font-sans">
      <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl w-full max-w-md border border-[#A68846]/30 relative z-10">
        <h1 className="text-3xl font-serif text-[#A68846] mb-1 text-center">Link Generator</h1>
        <p className="text-center text-[#A0A0A0] text-sm mb-8">
          {WEDDING.brideName} &amp; {WEDDING.groomName}
        </p>

        <form className="space-y-6" onSubmit={handleGenerate}>
          <div>
            <label htmlFor="prefix" className="block text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">
              Select Prefix
            </label>
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value as Prefix)}
              className="w-full bg-black/50 border border-[#A68846]/50 text-[#A68846] rounded-lg p-3 focus:outline-none focus:border-[#A68846] cursor-pointer"
            >
              {PREFIXES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="guest" className="block text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">
              Guest Name
            </label>
            <input
              id="guest"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sanjaya"
              autoComplete="off"
              className="w-full bg-black/50 border border-[#A68846]/50 text-[#A68846] rounded-lg p-3 focus:outline-none focus:border-[#A68846] placeholder:text-[#A68846]/30"
            />
          </div>

          <button
            type="submit"
            disabled={!previewName}
            className="w-full py-3 bg-gradient-to-r from-[#A68846] to-[#91763A] text-[#111111] font-extrabold uppercase tracking-[0.2em] text-sm rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate Link
          </button>
        </form>

        {generated && (
          <div className="mt-8 p-5 bg-black/60 border border-[#A68846]/30 rounded-lg text-[#A0A0A0] text-sm flex flex-col gap-4">
            {isStale && (
              <p className="text-amber-400 text-xs">Details changed — click Generate Link again.</p>
            )}
            <div>
              <p className="font-semibold text-[#A68846] mb-1">Generated Link</p>
              <a href={generated.link} target="_blank" rel="noreferrer" className="break-all underline text-[#d8c290]">
                {generated.link}
              </a>
            </div>
            <div>
              <p className="font-semibold text-[#A68846] mb-1">Message Preview</p>
              <div className="whitespace-pre-wrap break-words bg-black/40 p-3 rounded border border-white/5 text-xs leading-relaxed">
                {buildMessage(generated)}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            type="button"
            disabled={!canCopy}
            onClick={() => generated && handleCopy(generated.link, 'Link copied!')}
            className="flex-1 py-2 border border-[#A68846] text-[#A68846] font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-[#A68846]/10 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Copy Link Only
          </button>
          <button
            type="button"
            disabled={!canCopy}
            onClick={() => generated && handleCopy(buildMessage(generated), 'Message copied!')}
            className="flex-1 py-2 bg-[#A68846] text-[#111111] font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-[#91763A] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Copy Full Message
          </button>
        </div>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2 rounded-full bg-[#A68846] text-[#111111] text-sm font-bold shadow-lg">
          {toast}
        </div>
      )}

      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ background: 'radial-gradient(circle at center, #A68846 0%, transparent 70%)' }} />
    </div>
  );
};
