"use client";

import React, { useState, useEffect } from 'react';
import AboutSection from './components/AboutSection';

export default function AftertasteHome() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-[#E5E5E5] font-sans selection:bg-white selection:text-black overflow-x-hidden">
      
      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 w-full flex justify-between items-center px-6 py-5 z-40 transition-all duration-500 ${scrolled ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl' : 'bg-gradient-to-b from-black/90 via-black/40 to-transparent'}`}>
        <div className="font-bold text-xl tracking-tighter uppercase flex items-center gap-3">
          {/* Logo Updated ke logo.jpg */}
          <div className="w-8 h-8 relative rounded-full overflow-hidden border border-white/20 shadow-inner shrink-0 bg-[#111]">
            <img src="/logo.jpg" alt="Aftertaste Logo" className="w-full h-full object-cover" />
          </div>
          Aftrtst.
        </div>
        <button onClick={() => setIsMenuOpen(true)} className="flex flex-col gap-1.5 p-2 group cursor-pointer" aria-label="Open Menu">
          <div className="w-8 h-[2px] bg-white group-hover:w-6 transition-all duration-300"></div>
          <div className="w-8 h-[2px] bg-white group-hover:w-4 transition-all duration-300"></div>
        </button>
      </nav>

      {/* --- SIDE MENU --- */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-[400px] bg-[#0A0A0A] border-l border-white/10 z-50 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] flex flex-col h-[100dvh]`}>
        <div className="flex justify-between items-center p-6 border-b border-white/5 shrink-0">
          {/* Logo Updated ke logo.jpg */}
          <div className="w-8 h-8 relative rounded-full overflow-hidden border border-white/20 shadow-inner shrink-0 bg-[#111]">
            <img src="/logo.jpg" alt="Aftertaste Logo" className="w-full h-full object-cover" />
          </div>
          <button onClick={() => setIsMenuOpen(false)} className="text-white/50 hover:text-white transition-colors p-2 bg-white/5 rounded-full">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div className="flex-grow overflow-y-auto px-6 py-10 flex flex-col items-center gap-6 text-lg tracking-widest uppercase font-light">
          <a href="#home" onClick={() => setIsMenuOpen(false)} className="hover:text-white text-white/50 transition-colors">Home</a>
          <div className="w-8 h-[1px] bg-white/10"></div>
          <a href="#signature" onClick={() => setIsMenuOpen(false)} className="hover:text-white text-white/50 transition-colors">Our Beans</a>
          <div className="w-8 h-[1px] bg-white/10"></div>
          <a href="#philosophy" onClick={() => setIsMenuOpen(false)} className="hover:text-white text-white/50 transition-colors">Philosophy</a>
          <div className="w-8 h-[1px] bg-white/10"></div>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="hover:text-white text-white/50 transition-colors">Our Story</a>
          <div className="w-8 h-[1px] bg-white/10"></div>
          <a href="#location" onClick={() => setIsMenuOpen(false)} className="hover:text-white text-white/50 transition-colors">Location</a>
        </div>
        <div className="p-6 border-t border-white/5 shrink-0 bg-[#0A0A0A]">
          <div className="flex justify-center gap-6 mb-6 text-xs font-bold text-white/30 tracking-widest">
            <a href="#" className="hover:text-white transition-colors">IG</a>
            <a href="#" className="hover:text-white transition-colors">TK</a>
          </div>
          <a href="https://wa.me/6281234567890" className="w-full py-4 bg-white text-black text-center font-bold uppercase tracking-widest hover:bg-gray-200 active:scale-95 transition-all block">Reservation</a>
        </div>
      </div>
      {isMenuOpen && <div onClick={() => setIsMenuOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"></div>}

      {/* --- 1. HERO SECTION --- */}
      <section id="home" className="relative w-full h-[100dvh] flex flex-col justify-end p-8 pb-20">
        <div className="absolute inset-0 z-0">
          <img src="gambar-utama.jpg" alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent z-10"></div>
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")'}}></div>
        </div>
        <div className="relative z-10 flex flex-col">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-[1px] h-12 bg-white/30"></div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/50 font-bold transform -rotate-180" style={{ writingMode: 'vertical-rl' }}>Est. 2023</p>
          </div>
          <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-6 text-white drop-shadow-2xl">
            Taste <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">The Void.</span>
          </h1>
          <div className="flex flex-col gap-3">
             <p className="text-white/70 text-sm max-w-[280px] font-light tracking-wide leading-relaxed border-l border-white/20 pl-4">Minimalist roastery & coffee space. Where darkness meets the perfect blend.</p>
             <a href="#signature" className="self-start text-[10px] font-bold uppercase tracking-widest text-white/50 hover:text-white mt-2 transition-colors flex items-center gap-2">Explore Beans <span className="text-lg">↓</span></a>
          </div>
        </div>
      </section>

      {/* --- 2. THE ROASTERY (Integrasi Produk Tokopedia & Grid Desktop) --- */}
      <section id="signature" className="py-20 bg-[#050505] overflow-hidden">
        <div className="px-6 mb-10 flex justify-between items-end max-w-6xl mx-auto">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2 font-bold">From The Roastery</p>
            <h2 className="text-3xl font-black uppercase tracking-tighter">Our<br/>Beans.</h2>
          </div>
          <div className="w-16 h-16 border border-white/80 flex items-center justify-center rounded-full text-[10px] uppercase font-black tracking-widest text-center leading-tight rotate-12 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            Shop<br/>Now
          </div>
        </div>

        {/* 
          Merapikan Grid:
          Di Mobile (HP): flex & overflow-x-auto (Scroll Horizontal)
          Di Desktop (md:): grid & grid-cols-4 (4 Kolom Rapi)
        */}
        <div className="flex md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible gap-4 px-6 pb-8 snap-x snap-mandatory scrollbar-hide max-w-6xl mx-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          
          {/* Produk 1 */}
          <a href="https://www.tokopedia.com/aftertaste-coffee/espresso-blend-houseblend-heavy-heap-70-arabica-x-30-robusta?extParam=src%3Dshop&aff_unique_id=VjgAA7m2bXTO_OF33KO1Kt1pRGeMEHWJKkBJ_pxsJATwWO5sQGS90_HF8Ge6WvDNd7o%3D&channel=whatsapp&chain_key=" target="_blank" rel="noopener noreferrer" className="min-w-[220px] md:min-w-0 snap-center group cursor-pointer block">
            <div className="relative w-full aspect-[4/5] bg-[#111] overflow-hidden mb-4 border border-white/5 group-hover:border-white/40 transition-colors">
              <img src="tokopedia-1.jpeg" alt="Espresso Blend Heavy Heap" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[9px] font-bold uppercase tracking-widest bg-green-600 px-2 py-1 rounded-sm text-white">Tokopedia</span>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="font-bold text-sm tracking-tight uppercase line-clamp-2 mb-1 group-hover:text-white text-white/90">Espresso Blend | Houseblend Heavy Heap 70...</h3>
              <span className="text-white/60 text-xs font-light tracking-wide">Rp 110.000</span>
            </div>
          </a>

          {/* Produk 2 */}
          <a href="https://www.tokopedia.com/aftertaste-coffee/maduarjo-hermetically-selaed-natural-arabica-filter-roast?extParam=src%3Dshop&aff_unique_id=VjgAA7m2bXTO_OF33KO1Kt1pRGeMEHWJKkBJ_pxsJATwWO5sQGS90_HF8Ge6WvDNd7o%3D&channel=whatsapp&chain_key=" target="_blank" rel="noopener noreferrer" className="min-w-[220px] md:min-w-0 snap-center group cursor-pointer block">
            <div className="relative w-full aspect-[4/5] bg-[#111] overflow-hidden mb-4 border border-white/5 group-hover:border-white/40 transition-colors">
              <img src="tokopedia-2.jpeg" alt="Maduarjo Hermetically" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[9px] font-bold uppercase tracking-widest bg-green-600 px-2 py-1 rounded-sm text-white">Tokopedia</span>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="font-bold text-sm tracking-tight uppercase line-clamp-2 mb-1 group-hover:text-white text-white/90">Maduarjo Hermetically Sealed Natural | Arabica |...</h3>
              <span className="text-white/60 text-xs font-light tracking-wide">Rp 150.000</span>
            </div>
          </a>

          {/* Produk 3 */}
          <a href="https://www.tokopedia.com/aftertaste-coffee/espresso-blend-houseblend-rocksolid-full-arabica-premium?extParam=src%3Dshop&aff_unique_id=VjgAA7m2bXTO_OF33KO1Kt1pRGeMEHWJKkBJ_pxsJATwWO5sQGS90_HF8Ge6WvDNd7o%3D&channel=whatsapp&chain_key=" target="_blank" rel="noopener noreferrer" className="min-w-[220px] md:min-w-0 snap-center group cursor-pointer block">
            <div className="relative w-full aspect-[4/5] bg-[#111] overflow-hidden mb-4 border border-white/5 group-hover:border-white/40 transition-colors">
              <img src="tokopedia-3.jpeg" alt="Rocksolid Full Arabica" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[9px] font-bold uppercase tracking-widest bg-green-600 px-2 py-1 rounded-sm text-white">Tokopedia</span>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="font-bold text-sm tracking-tight uppercase line-clamp-2 mb-1 group-hover:text-white text-white/90">Espresso Blend | Houseblend Rocksolid Full...</h3>
              <span className="text-white/60 text-xs font-light tracking-wide">Rp 160.000</span>
            </div>
          </a>

          {/* Produk 4 */}
          <a href="https://www.tokopedia.com/aftertaste-coffee/biji-kopi-robusta-premium?extParam=src%3Dshop&aff_unique_id=VjgAA7m2bXTO_OF33KO1Kt1pRGeMEHWJKkBJ_pxsJATwWO5sQGS90_HF8Ge6WvDNd7o%3D&channel=whatsapp&chain_key=" target="_blank" rel="noopener noreferrer" className="min-w-[220px] md:min-w-0 snap-center group cursor-pointer block">
            <div className="relative w-full aspect-[4/5] bg-[#111] overflow-hidden mb-4 border border-white/5 group-hover:border-white/40 transition-colors">
              <img src="tokopedia-4.jpeg" alt="Robusta Premium" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[9px] font-bold uppercase tracking-widest bg-green-600 px-2 py-1 rounded-sm text-white">Tokopedia</span>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="font-bold text-sm tracking-tight uppercase line-clamp-2 mb-1 group-hover:text-white text-white/90">Biji Kopi Robusta Premium</h3>
              <span className="text-white/60 text-xs font-light tracking-wide">Rp 165.000</span>
            </div>
          </a>

        </div>
      </section>

      {/* --- 3. THE PHILOSOPHY --- */}
      <section id="philosophy" className="px-6 py-10 bg-[#050505]">
        <div className="w-full max-w-6xl mx-auto bg-[#0A0A0A] border border-white/5 p-6 md:p-10 group hover:border-white/20 transition-colors duration-500 shadow-2xl">
          <div className="relative w-full h-[250px] bg-[#111] mb-8 overflow-hidden">
            <img src="gambar-utama-2.jpg" alt="Our Values" className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-1000 grayscale" />
            <div className="absolute inset-0 border border-white/10 m-2 pointer-events-none"></div>
          </div>
          <div className="flex flex-col">
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-3">The Philosophy</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter leading-[0.9] mb-6">Silent Space.<br/>Loud Coffee.</h2>
            <p className="text-sm font-light text-white/60 leading-relaxed max-w-md border-l border-white/20 pl-4">Lebih dari sekadar estetika visual. Kami mendesain ruang dan menyeduh setiap cangkir kopi untuk menciptakan ketenangan yang absolut. Sebuah tempat di mana Anda bisa melarikan diri dari kebisingan kota Batu, menikmati keheningan, dan meresapi rasa yang dalam.</p>
          </div>
        </div>
      </section>

      {/* --- 4. ABOUT SECTION COMPONENT --- */}
      <AboutSection />

      {/* --- 5. LOCATION MAPS --- */}
      <section id="location" className="px-6 py-20 bg-[#050505]">
        <h2 className="text-sm uppercase tracking-[0.3em] text-white/50 mb-8 max-w-6xl mx-auto">Visit Us</h2>
        <div className="w-full max-w-6xl mx-auto bg-[#0A0A0A] border border-white/10 p-6 mb-6 group hover:border-white/20 transition-colors relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none group-hover:bg-white/10 transition-colors"></div>
          <p className="font-bold text-lg mb-1 relative z-10">Aftertaste Coffee Batu</p>
          <p className="text-white/50 text-sm leading-relaxed mb-6 relative z-10">Jl. Semeru, Punten, Kec. Bumiaji, Kota Batu, Jawa Timur 65338</p>
          <div className="flex justify-between items-center relative z-10">
            <p className="text-[10px] uppercase tracking-widest text-white/40">Opens Daily • 08.00 - 23.00</p>
            {/* Tautan untuk membuka Google Maps langsung di tab baru */}
            <a href="https://maps.app.goo.gl/uXhYkZ9p1P4qXgZ9" target="_blank" rel="noopener noreferrer" className="text-xl hover:rotate-12 transition-transform text-white/80 hover:text-white">↗</a>
          </div>
        </div>
        
        <div className="relative w-full max-w-6xl mx-auto h-[350px] border border-white/10 bg-[#111] overflow-hidden group">
          {/* Layer Pelindung Anti-Scroll Bug di Mobile */}
          <div className="absolute inset-0 z-20 pointer-events-auto group-hover:pointer-events-none transition-all"></div>
          
          {/* Iframe Maps Asli Aftertaste Coffee */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15808.12680873557!2d112.5343922029919!3d-7.891752157021643!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e788122b0d4697f%3A0xd55e007c0c754af!2sAftertaste%20Coffee%20Batu!5e0!3m2!1sid!2sid!4v1777711198829!5m2!1sid!2sid" 
            className="w-full h-full border-0 opacity-60 grayscale-[80%] contrast-[1.2] invert group-hover:opacity-100 group-hover:invert-0 transition-all duration-1000 z-10" 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* --- 6. FOOTER --- */}
      <footer className="w-full px-6 py-12 text-center border-t border-white/5 bg-[#0A0A0A]">
        {/* Logo Updated ke logo.jpg */}
        <div className="w-10 h-10 relative rounded-full overflow-hidden border border-white/20 shadow-inner mx-auto mb-8 bg-[#111]">
           <img src="/logo.jpg" alt="Aftertaste Logo" className="w-full h-full object-cover" />
        </div>
        <div className="opacity-40 hover:opacity-100 transition-opacity cursor-default">
          <p className="text-[9px] text-white/50 uppercase tracking-[0.3em] font-bold">Engineered by</p>
          <p className="text-[12px] text-white tracking-widest uppercase mt-1.5">Yofamo Webstudio</p>
        </div>
      </footer>

    </main>
  );
}