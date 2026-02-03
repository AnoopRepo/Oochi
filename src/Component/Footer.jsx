import React from 'react'

const Footer = () => {
  return (
    <div className='w-full h-screen bg-zinc-900 flex gap-5 p-10 font-["Founders_Grokster_X-Condensed"]'>
        <div className='h-full w-1/2  relative '> 
        <h1  className='text-[6vw] uppercase leading-none   font-semibold'>eye-</h1>
        <h1  className='text-[6vw] uppercase leading-none   font-semibold'>opening</h1>
        <img className='absolute bottom-20 left-10 ' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
        </div>
        <div className='h-full w-1/2 '>
        <h1  className='text-[6vw] uppercase leading-none   font-semibold'>presentation</h1>
        <div className='py-10' >
        <a className='text-xl capitalize block' href="#">facebook</a>
        <a className='text-xl capitalize block' href="#">instagram</a>
        <a className='text-xl capitalize block' href="#">twitter</a>
        </div> 
        </div>
      
    </div>
  )
}

export default Footer
