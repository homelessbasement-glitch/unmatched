export default function LogoStrip() {
  // We duplicate the list to ensure a seamless infinite scroll
  const items = Array.from({ length: 6 }).map((_, i) => (
    <div
      key={`logo-a-${i}`}
      className="flex items-center justify-center w-40 h-16 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
    >
      {/* TODO: Replace with real client logos */}
      <div className="text-xl font-bold tracking-widest uppercase text-zinc-500">
        Brand {i + 1}
      </div>
    </div>
  ));

  const itemsDupe = Array.from({ length: 6 }).map((_, i) => (
    <div
      key={`logo-b-${i}`}
      className="flex items-center justify-center w-40 h-16 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
    >
      {/* TODO: Replace with real client logos */}
      <div className="text-xl font-bold tracking-widest uppercase text-zinc-500">
        Brand {i + 1}
      </div>
    </div>
  ));

  return (
    <section id="clients" className="py-12 border-y border-white/5 bg-[#0a0a0c] overflow-hidden">
      <div className="container mb-8">
        <p className="text-center text-sm font-medium text-zinc-500 tracking-wider uppercase">
          Trusted by ambitious teams
        </p>
      </div>
      
      <div className="relative flex overflow-hidden w-full group">
        <div className="marquee-inner">
          {items}
          {itemsDupe}
        </div>
        
        {/* Gradient fades on edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0a0a0c] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a0a0c] to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
