import { motion } from 'framer-motion';
import React from 'react'
import { FaLongArrowAltUp } from "react-icons/fa";

const Landing = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.1" className='w-full  bg-zinc-900  pt-1'>
        <div className='textstructure mt-40 px-20'>
            {["we create","Eye Opening","Presentation"].map((item,index)=>{
                return <div key={index} className='masker '>
               <div key={index} className='w-fit flex items-center'>
                {index == 1 && (
                
                  <motion.div initial={{width:0}} transition={{ease:[0.76,0,0.24 ,1] ,duration : 1}} animate={{width:"7vw"}} className=' w-[9vw] h-[4.8vw] mr-2 rounded-md  relative bg-green-500'></motion.div>)}
               <h1 key={index} className='uppercase text-[7vw] leading-[6vw] tracking-tighter font-["Founders_Grokster_X-Condensed"]'>
                    {item}
                </h1>
               </div>
            </div>
            })}   
        </div>
      <div className=' flex justify-between items-center py-2 px-5 border-t-[1px] border-zinc-800 mt-20'>
        {["For public and private companies","From the pitch to IPO"].map((item,index)=>{
          return  <p key={index} className='text-md font-light tracking-tighter  leading-none'>{item}</p>
        })}      
      <div className='start flex items-center gap-2 py-1  '>
        <div className='px-4 p-2 border-2 rounded-full border-zinc-600  text-xs capitalize'>start the project</div>
            <div className='w-10 h-10 flex items-center  justify-center border-[1] border-zinc-600 upercase'> 
                <span className='rotate-[45deg]'><FaLongArrowAltUp/></span>
                </div>
        
      </div>
      </div>
    </div>
  )
}

export default Landing
