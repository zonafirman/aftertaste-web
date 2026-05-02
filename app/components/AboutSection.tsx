"use client";

import React, { useRef } from 'react';

export default function AboutSection() {
  // Referensi untuk mengontrol pemutar video tanpa kontrol bawaan browser
  const videoRef = useRef<HTMLVideoElement>(null);

  // Fungsi untuk Desktop: Mainkan saat Hover
  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.log("Autoplay dicegah browser:", err));
    }
  };

  // Fungsi untuk Desktop: Jeda saat Mouse pergi
  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  // Fungsi untuk Mobile: Mainkan/Jeda saat disentuh (Tap)
  const handleMobileTap = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(err => console.log("Autoplay dicegah browser:", err));
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <section id="about" className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      {/* Dekorasi Cahaya Halus di Background */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/[0.01] rounded-full blur-[100px] pointer-events-none"></div>

      {/* --- Bagian 1: Our Story (Diperbarui dengan Video Interaktif) --- */}
      <div className="px-6 mb-16 relative z-10 max-w-6xl mx-auto">
        <h2 className="text-[10px] uppercase tracking-[0.4em] text-white/50 mb-4 font-bold">The Origin</h2>
        <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.9] mb-8 drop-shadow-lg">
          Born in <br/> <span className="text-white/40">The Shadows.</span>
        </h3>
        
        {/* CONTAINER VIDEO HOVER */}
        <div 
          className="relative w-full aspect-video bg-[#111] mb-8 overflow-hidden group border border-white/10 cursor-pointer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={handleMobileTap}
        >
          {/* Video Element: Tersembunyi kontrolnya, auto-loop, dan senyap */}
          <video 
            ref={videoRef}
            src="/vidio-utama.mp4" 
            className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
            muted 
            playsInline 
            loop
            preload="auto"
          />
          {/* Overlay gradasi agar tepi bawah menyatu dengan background */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none"></div>
          
          {/* Indikator Halus (Opsional, membantu user Mobile tahu ini interaktif) */}
          <div className="absolute bottom-4 right-4 text-[9px] uppercase tracking-widest text-white/40 font-bold bg-black/50 backdrop-blur-sm px-3 py-1.5 border border-white/10 rounded-sm opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <span className="hidden md:inline">Hover to Play</span>
            <span className="inline md:hidden">Tap to Play</span>
          </div>
        </div>
        
        <p className="text-sm font-light leading-relaxed tracking-wide text-white/70 border-l border-white/20 pl-4">
          Selamat datang di Aftertaste, ruang seduh yang lahir dari obsesi terhadap kesempurnaan ekstraksi. Kami tidak hanya menyajikan kopi, tapi mengurasi pengalaman di mana setiap tegukan meninggalkan jejak rasa yang mendalam di tengah sejuknya Kota Batu.
        </p>
      </div>

      {/* --- Bagian 2: The Manifesto (Visi & Misi) --- */}
      <div className="px-6 mb-24 flex flex-col md:flex-row gap-4 relative z-10 max-w-6xl mx-auto">
        {/* Visi */}
        <div className="w-full md:w-1/2 bg-[#0A0A0A] border border-white/10 p-6 md:p-10 group hover:border-white/40 transition-colors duration-500 relative overflow-hidden cursor-default">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
          <div className="w-8 h-8 border border-white/20 flex items-center justify-center text-[10px] font-bold mb-8 text-white/50 group-hover:text-white transition-colors">01</div>
          <h4 className="text-2xl font-black uppercase tracking-tighter mb-3">The Vision</h4>
          <p className="text-xs text-white/50 font-light leading-relaxed">
            Menjadi anomali di tengah kebisingan. Kami merancang Aftertaste sebagai tempat pelarian (sanctuary) terbaik di Kota Batu, menyajikan kualitas tanpa kompromi bagi para purist kopi.
          </p>
        </div>
        
        {/* Misi */}
        <div className="w-full md:w-1/2 bg-[#0A0A0A] border border-white/10 p-6 md:p-10 group hover:border-white/40 transition-colors duration-500 relative overflow-hidden cursor-default">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
          <div className="w-8 h-8 border border-white/20 flex items-center justify-center text-[10px] font-bold mb-8 text-white/50 group-hover:text-white transition-colors">02</div>
          <h4 className="text-2xl font-black uppercase tracking-tighter mb-3">The Mission</h4>
          <p className="text-xs text-white/50 font-light leading-relaxed">
            Eksplorasi biji kopi yang berani, presisi matematis dalam setiap penyeduhan, dan dedikasi penuh pada pemeliharaan estetika ruang minimalis.
          </p>
        </div>
      </div>

      {/* --- Bagian 3: The Space (Galeri Asimetris Desktop & Mobile) --- */}
      <div className="px-6 relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
           <div className="w-8 h-[1px] bg-white/30"></div>
           <h4 className="text-[10px] uppercase tracking-[0.4em] text-white/50 font-bold">The Space</h4>
        </div>
        
        {/* Grid Asimetris ala Brutalism */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
           <div className="aspect-square md:aspect-[3/4] bg-[#111] overflow-hidden group border border-white/5 md:mt-10">
              <img src="gambar-ourstory-1.jpg" alt="Interior 1" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"/>
           </div>
           {/* Margin Top untuk efek naik-turun */}
           <div className="aspect-[3/4] md:aspect-square bg-[#111] overflow-hidden group mt-6 md:mt-0 border border-white/5">
              <img src="gambar-ourstory-2.jpg" alt="Interior 2" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"/>
           </div>
           {/* Margin negatif untuk efek naik-turun */}
           <div className="aspect-[3/4] md:aspect-[3/4] bg-[#111] overflow-hidden group -mt-6 md:mt-12 border border-white/5">
              <img src="gambar-ourstory-3.jpg" alt="Detail" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"/>
           </div>
           <div className="aspect-square md:aspect-square bg-[#111] overflow-hidden group border border-white/5 md:-mt-6">
              <img src="gambar-ourstory-4.jpg" alt="Outdoor" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"/>
           </div>
        </div>
      </div>
    </section>
  );
}