import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mx-auto max-w-[1380px] px-3 sm:px-6 lg:px-8 pb-4 sm:pb-6">
      <div className="rounded-[24px] sm:rounded-[28px] bg-[#4e150e] px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14 text-white">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Wordmark + Newsletter */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('top');
              }}
              className="ruhi-wordmark inline-block text-[26px] leading-none tracking-[-0.07em] text-white"
            >
              RUHI
            </a>
            <p className="mt-3 max-w-[260px] text-xs leading-relaxed text-white/80">
              Get in touch, we&apos;re here to help you find your everyday skincare essentials.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 max-w-[330px]">
              {subscribed ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2.5 text-xs font-medium text-white">
                  <Check className="h-3.5 w-3.5 text-[#f5e2d1]" />
                  <span>Thank you for joining the RUHI ritual list.</span>
                </div>
              ) : (
                <div className="flex items-center rounded-full bg-white p-1 pl-4 shadow-sm">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-transparent text-xs text-[#3b1e14] placeholder:text-[#6e5950]/70 focus:outline-none"
                    aria-label="Email address for newsletter"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#8c4d2e] px-4 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#733c21] whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Right: Giant Support Email */}
          <div className="lg:col-span-7 lg:pl-8">
            <a
              href="mailto:support@ruhi.com"
              className="block text-[34px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.06] tracking-[-0.025em] text-white transition-opacity hover:opacity-85 break-words"
            >
              support@ruhi.
              <br />
              com
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 sm:mt-16 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-white/75">© 2026 RUHI. All Rights Reserved</p>

          <nav
            className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-5 rounded-full bg-[#faf8f6] px-5 py-2.5 text-[12px] font-medium text-[#3b1e14] self-start sm:self-auto"
            aria-label="Footer navigation"
          >
            {[
              { label: 'Shop', target: 'ritual' },
              { label: 'Skin Concerns', target: 'concerns' },
              { label: 'Science', target: 'results' },
              { label: 'About', target: 'about' },
            ].map((item) => (
              <button
                key={item.target}
                onClick={() => onNavigate(item.target)}
                className="transition-colors hover:text-[#8c4d2e] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
