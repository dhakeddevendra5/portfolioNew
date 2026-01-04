"use client"
import { hero } from '@/lib/data/hero';
import React from 'react';
import TextType from '../TextChanger/TextType';

const HeroSection = () => {
    return (
        <section className="flex items-center justify-start px-4 py-20"
            style={{
                boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)',
                textShadow: '0 0 10px rgba(0, 255, 255, 0.5)'
            }}
        >
            <div className="w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-8 md:p-12 lg:p-16">
                {/* Heading with Neon Glow */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-start mb-6 text-cyan-400">
                    {hero.name}
                </h1>

                {/* Subheading */}
                <div className="text-xl md:text-2xl text-white/80 text-start mb-8">
                    <TextType
                        text={hero.roles}
                        typingSpeed={75}
                        pauseDuration={1500}
                        showCursor={true}
                        cursorCharacter="|"
                    />
                </div>

                {/* Description Text */}
                <p className="text-base md:text-lg text-white/60 leading-relaxed max-w-2xl text-justify">
                    {hero.description}
                </p>

                {/* Optional CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-start mt-10">
                    <button className="relative px-8 py-3 rounded-xl font-medium text-base bg-cyan-400/10 text-cyan-400 border-2 border-cyan-400/50 hover:bg-cyan-400/20 transition-all duration-300"
                        style={{
                            boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)',
                            textShadow: '0 0 10px rgba(0, 255, 255, 0.5)'
                        }}
                    >
                        Resume
                    </button>
                    <button className="px-8 py-3 rounded-xl font-medium text-base bg-cyan-400/10 text-cyan-400 border-2 border-cyan-400/50 hover:bg-cyan-400/20 transition-all duration-300"
                        style={{
                            boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)',
                            textShadow: '0 0 10px rgba(0, 255, 255, 0.5)'
                        }}
                    >
                        Projects
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;