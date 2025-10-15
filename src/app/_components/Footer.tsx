import React from 'react'
import RoundedButton from './RoundedButton'
import Link from 'next/link'

function Footer() {
  return (
    <div className='px-[3%]'>
        <div className='flex items-center justify-between text-2xl font-medium tracking-tighter'>
            <h1>Creative Design Agency</h1>
            <h1 className='font-semibold pr-24'>Visonery Studio</h1>
            <h1>Based in Landon</h1>
        </div>
        <div className='text-center py-30'>
            <h1 className='text-lg'>Have a Project in mind ?</h1>
            <h1 className='uppercase text-8xl max-w-xl font-extrabold mx-auto py-2 pb-4'>Lets Work Together</h1>
            <RoundedButton>Get In Touch</RoundedButton>
        </div>
        <div className="links flex items-center py-5 justify-between">
            <h1>Powered by Framer</h1>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium mt-6 sm:mt-0">
          <Link href="/" className="hover:underline">
            Twitter
          </Link>
          <Link href="/" className="hover:underline">
            Instagram
          </Link>
          <Link href="/" className="hover:underline">
            Behance
          </Link>
          <Link href="/" className="hover:underline">
            Dribbble
          </Link>
        </div>
        <h1> Copyright © {new Date().getFullYear()}</h1>
        </div>
    </div>
  )
}

export default Footer