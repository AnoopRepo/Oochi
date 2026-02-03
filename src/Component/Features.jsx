import { motion } from 'framer-motion'
import React, { useState } from 'react'
import { Power4 } from 'gsap'

const Features = () => {
const [handleHover, sethandleHover] = useState("")

  return (
    <div >
      <div className='w-full bg-zinc-900 h-screen'>
        <div className='w-full p-10 '>
            <h1  className='text-5xl tracking-tight text-white border-b-2 pb-10 border-black'>Featured project</h1>
            </div>
            <div className='cards w-full flex gap-10 p-10 h-screen '>

            <div 
            onMouseEnter={()=>sethandleHover(true)} 
            onMouseLeave={()=>sethandleHover(false)} 
            className=' w-1/2 h-[70vh] relative'>
              
            <h1  className='text-5xl flex overflow-hidden   absolute left-full top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#76ef86]'>
            {"FYDE".split("").map((item,index)=>{
              <motion.span className='inline-block translate-y-full' 
              initial={{y:"100%"}}
              animate={handleHover ? {y:"0%"}:{y:"100%"}}
              transition={{ease:[0.22 , 1 , 0.36,1] ,delay : index*.06}}
              >{item}</motion.span>
            })}
            </h1>
                <div className='w-full h-full rounded-xl overflow-hidden '>
                    <img className='bg-contain bg-center' src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png" alt="" />
                </div>
                </div>
                <div className=' w-1/2 h-[70vh] relative'>
                <h1  className='text-5xl  flex overflow-hidden absolute left-full top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#76ef86]'>
            {"VISE".split("").map((item,index)=>{
              <motion.span className='inline-block translate-y-full' 
              initial={{y:"100%"}}
              animate={handleHover ? {y:"0%"}:{y:"100%"}}
              transition={{ease:[0.22 , 1 , 0.36,1] ,delay : index*.06}}
              >{item}</motion.span>
            })}
            </h1>
                <div className='w-full h-full rounded-xl    overflow-hidden'>
                    <img className='bg-cover bg-center' src="https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-1326x1101.png" alt="" />
                </div>
                </div>
            </div>
      </div>
    </div>
  )
}

export default Features
