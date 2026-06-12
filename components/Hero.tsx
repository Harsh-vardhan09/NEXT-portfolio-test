import React from 'react'
import { Spotlight } from './ui/spotlight'
import { cn } from '@/lib/utils'
import { TextGenerateEffect } from './ui/text-generate-effect'
import MagicButton from './ui/MagicButton'
import { FaLocationArrow } from 'react-icons/fa'

const Hero = () => {
    return (
        <section className='pb-20 pt-36'>
            <div className=''>
                <Spotlight className='-top-40 -left-10 md:-left-32 md:-top-20 h-screen' fill='white' />
                <Spotlight className='top-40 left-full  h-[80vh]' fill='purple' />
                <Spotlight className='top-28 left-80 h-[80vh] w-[50vw]' fill='blue' />
            </div>
            <div className="absolute inset-0 flex h-screen w-full items-center justify-center bg-white dark:bg-black-100">
                <div
                    className={cn(
                        "absolute inset-0 opacity-40",
                        "[background-size:60px_60px]",
                        "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
                        "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
                    )}
                />
                {/* Radial gradient for the container to give a faded look */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black-100"/>
            </div>
            <div className='flex justify-center relative my-20 z-10'>
                    <div className='mex-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center'>
                        <h1 className='uppercase tracking-widest text-xs text-center text-blue-100 max-w-80'>Dynamic web magic awith next js</h1>
                        <TextGenerateEffect className=' text-center text-[40px] md:text-5xl lg:text-6xl' words='Tranforming concepts into seamless Experience'/>
                        <p className='text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl'>
                            hi I'm harsh,Next.js developer based in India
                        </p>
                        <a href="#about">
                            <MagicButton icon={<FaLocationArrow/>} position='right' title='show my work'/>
                        </a>
                    </div>
            </div>
        </section>
    )
}

export default Hero