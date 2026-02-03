import { motion } from 'framer-motion'
import React from 'react'

const Marque = () => {
  return (
    
    <div data-scroll data-scroll-section data-scroll-speed=".1" className='w-full  py-20 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]'>
      <div className='border-t-2 p-2 border-b-2 font-bold border-zinc-300 flex gap-10 overflow-hidden whitespace-nowrap'>
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{duration:8 , ease:"linear" , repeat:Infinity }}  className=' text-[15vw] leading-none font-["FOunders_Grotesk_X-condensed"] uppercase'>we are ochi</motion.h1>
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{duration:8 , ease:"linear" , repeat:Infinity }}  className=' text-[15vw] leading-none font-["FOunders_Grotesk_X-condensed"] uppercase'>we are ochi</motion.h1>
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{duration:8 , ease:"linear" , repeat:Infinity }}  className=' text-[15vw] leading-none font-["FOunders_Grotesk_X-condensed"] uppercase'>we are ochi</motion.h1>
      </div>
    </div>
  )
}

export default Marque
