import React from 'react'
import { skills } from '@/lib/data/skills';

const Skills = () => {
    return (
        <>
            <section className="flex items-center justify-start px-4"
                style={{
                    boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)',
                    textShadow: '0 0 10px rgba(0, 255, 255, 0.5)'
                }}
            >
                <div className="w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-4 md:p-6 lg:p-8">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6 text-cyan-400">
                        {skills.section}
                    </h1>
                </div>
            </section>
        </>
    )
}

export default Skills