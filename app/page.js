'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FaCalendarAlt, FaArrowDown } from 'react-icons/fa';

export default function Home() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center px-4 py-12">
      <div className="max-w-5xl mx-auto text-center">
        
        {/* Bulle */}
        <div className="inline-flex items-center gap-4 px-8 py-10 md:px-10 md:py-4 bg-white rounded-full shadow-[0_8px_30px_rgba(126,234,196,0.3)] mb-10 md:mb-12">
          
          {/* Logo dans la bulle */}
          <div className="w-10 h-10 md:w-12 md:h-12 relative shrink-0">
            <Image 
              src="/logo.png" 
              alt="Logo" 
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-[#1a1a1a] font-bold tracking-wide text-sm md:text-base">
            CRÉER UN SITE WEB <span className="underline decoration-2 underline-offset-4">VRAIMENT</span> UNIQUE
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 md:mb-8 leading-[1.1] text-white px-4 md:px-8 tracking-tighter max-w-4xl mx-auto">
          Votre <span className="text-[#7EEAC4]">site</span> doit <span className="text-[#7EEAC4]">donner envie</span> de
          <br />
          rester, pas de{' '}
          <span className="relative inline-block">
            <span className="relative z-10 text-[#7EEAC4]">revenir</span>
            <span className="absolute inset-0 bg-[#1a1a1a] h-1 top-1/2 -rotate-6"></span>
          </span>{' '}
          en
          <br />
          <span className="relative inline-block">
            <span className="relative z-10 text-[#7EEAC4]">arrière</span>
            <span className="absolute inset-0 bg-[#1a1a1a] h-1 top-1/2 -rotate-6"></span>
          </span>.
        </h1>

        {/*  Sous-titre */}
        <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-10 md:mb-14 max-w-3xl mx-auto leading-relaxed px-4">
          Design moderne, SEO solide, Suivi complet :
          <br className="hidden md:block" />
          <span className="md:inline block mt-1 md:mt-0">on construit un site qui retient vos visiteurs et vous apporte des résultats.</span>
        </p>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center items-center px-4">
          
          {/* Bouton Principal avec tooltip */}
          <div className="relative w-full sm:w-auto">
            <button
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              className="w-full sm:w-auto px-7 md:px-9 py-4 md:py-5 bg-[#7EEAC4] text-[#1a1a1a] font-bold rounded-xl hover:bg-[#6DD9B3] transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl hover:scale-105 text-base md:text-lg"
            >
              <FaCalendarAlt size={20} className="flex-shrink-0" />
              <span>Prendre RDV</span>
            </button>
            
            {/* Tooltip avec image */}
            {showTooltip && (
              <div className="hidden sm:block absolute -bottom-20 left-1/2 transform -translate-x-1/2 z-10">
                <div className="relative w-32 h-16">
                  <Image 
                    src="/click.png" 
                    alt="Un p'tit clic?" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bouton Secondaire */}
          <button className="w-full sm:w-auto group px-7 md:px-9 py-4 md:py-5 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-3 border-2 border-[#7EEAC4] text-[#7EEAC4] hover:bg-[#7EEAC4] hover:text-[#1a1a1a] hover:scale-105 text-base md:text-lg">
            <span>Découvrir nos projets</span>
            <FaArrowDown className="group-hover:translate-y-1 transition-transform duration-300 shrink-0" size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}