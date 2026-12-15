import { useState } from 'react';
import { ShoppingBag, User, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenAccount,
  onNavigate,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Shop', target: 'ritual' },
    { label: 'Skin Concerns', target: 'concerns' },
    { label: 'Science', target: 'results' },
    { label: 'About', target: 'about' },
  ];

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#efece8]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Desktop: Nav Links on Left */}
        <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#3b1e14]">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleLinkClick(item.target)}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#3b1e14]/85 transition-colors hover:text-[#8c4d2e] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#8c4d2e] after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Brand Wordmark: Left on Mobile, Centered on Desktop */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="ruhi-wordmark text-[26px] sm:text-[28px] leading-none tracking-[-0.08em] text-[#4e150e] whitespace-nowrap shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          RUHI
        </a>

        {/* Right Actions: Bag + User on Desktop, Bag (when items) + Hamburger on Mobile */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenCart}
            className="relative hidden md:flex h-9 w-9 items-center justify-center rounded-full border border-[#3b1e14]/20 text-[#3b1e14] transition-colors hover:bg-[#3b1e14] hover:text-white cursor-pointer"
            aria-label={`Shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8c4d2e] px-1 text-[10px] font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenAccount}
            className="hidden md:flex h-9 w-9 items-center justify-center rounded-full border border-[#3b1e14]/20 text-[#3b1e14] transition-colors hover:bg-[#3b1e14] hover:text-white cursor-pointer"
            aria-label="Account & Skin Profile"
          >
            <User className="h-4 w-4" strokeWidth={1.6} />
          </button>

          {cartCount > 0 && (
            <button
              onClick={onOpenCart}
              className="relative flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[#3b1e14]/15 text-[#3b1e14] cursor-pointer"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8c4d2e] px-1 text-[10px] font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex md:hidden h-9 w-9 items-center justify-center text-[#3b1e14] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#3b1e14]/10 bg-[#faf8f6] px-5 py-4">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleLinkClick(item.target)}
                className="text-left py-1.5 text-sm font-medium text-[#3b1e14] hover:text-[#8c4d2e] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 border-t border-[#3b1e14]/10 flex items-center gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="rounded-full bg-[#8c4d2e] px-4 py-2 text-xs font-medium text-white cursor-pointer"
              >
                Bag ({cartCount})
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="rounded-full border border-[#3b1e14]/20 px-4 py-2 text-xs font-medium text-[#3b1e14] cursor-pointer"
              >
                Skin Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
