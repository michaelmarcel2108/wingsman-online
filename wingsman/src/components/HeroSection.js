"use client";
const HeroSection = () => {
  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center text-center bg-black overflow-hidden pt-20">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-yellow-400/5 blur-[100px] rounded-full"></div>

      <div className="relative z-10 px-6">
        {/* Ukuran Teks sudah dikecilkan */}
        <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter mb-4 italic">
          WINGS<span className="text-yellow-400">MAN</span>
        </h1>
        <p className="text-lg md:text-xl font-medium text-white/40 mb-12 tracking-[0.3em] uppercase">
          Authentic Chicken Wings
        </p>

        {/* Info Box */}
        <div className="inline-flex flex-col md:flex-row gap-4 bg-white/[0.03] backdrop-blur-md p-2 rounded-3xl border border-white/10">
          <div className="px-8 py-4 flex items-center gap-4">
            <span className="text-xl">📍</span>
            <div className="text-left">
              <p className="text-[10px] text-yellow-400 font-black uppercase tracking-widest">Location</p>
              <p className="text-white text-sm font-bold uppercase">Food Court Singaraja</p>
            </div>
          </div>
          <div className="hidden md:block w-px h-10 self-center bg-white/10"></div>
          <div className="px-8 py-4 flex items-center gap-4">
            <span className="text-xl">🕑</span>
            <div className="text-left">
              <p className="text-[10px] text-yellow-400 font-black uppercase tracking-widest">Open Hours</p>
              <p className="text-white text-sm font-bold uppercase">16:00 - 22:00 WITA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;