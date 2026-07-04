"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080809] border-t border-white/5 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-2">
            <a href="/" className="font-display text-2xl font-bold tracking-tight text-white mb-4 block cursor-none">
              Unmatched
            </a>
            <p className="text-zinc-400 max-w-sm">
              We build digital experiences that refuse to be ignored. Premium web design and development for ambitious brands.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {["Work", "Services", "Process", "About"].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} onClick={(e) => handleScroll(e, `#${item.toLowerCase()}`)} className="text-zinc-400 hover:text-violet-400 transition-colors cursor-none text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Socials</h4>
            <ul className="flex flex-col gap-3">
              {["Twitter", "LinkedIn", "Instagram", "Dribbble"].map(item => (
                <li key={item}>
                  <a href="#" className="text-zinc-400 hover:text-violet-400 transition-colors cursor-none text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>&copy; {currentYear} Unmatched Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors cursor-none">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors cursor-none">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
