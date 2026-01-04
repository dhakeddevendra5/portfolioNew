import HeroSection from '@/components/herosection/home'
import Project from '@/components/projects/project'
import Skills from '@/components/skills/skills'
import React from 'react'

const Homepage = () => {
    return (
        <div className=' py-6 max-w-7xl mx-auto'>
            <HeroSection />
            <Skills />
            <Project />
        </div>
    )
}

export default Homepage