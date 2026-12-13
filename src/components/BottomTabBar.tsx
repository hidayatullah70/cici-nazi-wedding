import { Calendar, Heart, Home, Images, Send } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#beranda', label: 'Beranda', icon: Home },
  { href: '#mempelai', label: 'Mempelai', icon: Heart },
  { href: '#acara', label: 'Acara', icon: Calendar },
  { href: '#galeri', label: 'Galeri', icon: Images },
] as const;

export function BottomTabBar() {
  return (
    <nav
      aria-label="Navigasi cepat bawah"
      className="md:hidden fixed bottom-3 inset-x-0 z-40 px-3 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-md w-full bg-[#FAF9F7]/95 backdrop-blur-md border border-[#E4E2DD] shadow-lg rounded-full p-1.5 flex items-center justify-between gap-1">
        <div className="flex items-center flex-1 justify-around min-w-0">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className="flex flex-col items-center justify-center gap-0.5 min-w-[48px] min-h-[42px] px-1.5 py-1 rounded-full text-[#575652] hover:text-[#141413] hover:bg-[#F2F1EE] transition-colors"
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-[10px] font-medium leading-none">{label}</span>
            </a>
          ))}
        </div>

        <a
          href="#rsvp"
          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 bg-[#2D4739] text-white text-xs font-medium rounded-full hover:bg-[#1F352B] transition-colors whitespace-nowrap shrink-0 shadow-xs"
        >
          <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Reservasi</span>
        </a>
      </div>
    </nav>
  );
}
