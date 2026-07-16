import React from 'react'

export const Translatorstart = ({onStart}) => {
  return (
    <div className='w-full h-full flex flex-col justify-center items-center p-6 sm:p-12'>
        <div className='w-full h-64 bg-gradient-to-l from-[#fceabb] to-[#ba42c0] rounded-t-full rounded-bl-full flex flex-col justify-center text-gray-800 pr-6'>
            <span className='font-shojumaru  text-center text-4xl sm:text-6xl'>Hellow</span>
            <span className='font-notoSansJp text-3xl text-right pr-6'>こんにちは</span>
            <span className='font-notoSansJp text-4xl text-right pr-4'>Bonjour</span>
            <span className='text-2xl text-right pr-2'>Hola</span>

        </div>
        <div className='w-full text-right space-y-5 mt-20 mb-36'>
            <h1 className='font-righteous text-4xl text-white uppercase'>EchoLingo</h1>
            <button className='w-32 h-10 bg-gradient-to-l from-[#fceabb] to-[#ba42c0] rounded-full font-righteous font-bold text-lg uppercase text-gray-800 tracking-widest active:translate-y-[1px]' onClick={onStart}>Start</button>
        </div>
    </div>
  )
}
