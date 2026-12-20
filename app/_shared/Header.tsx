"use client"
import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { UserButton, useUser, SignInButton } from '@clerk/nextjs'
function Header() {
    const {user}=useUser();
  return (
    <div className='flex items-center justify-between p-4'>
    <div className='flex gap-2 items-center'>
        <Image src={'/logo.png'} alt='logo' width={40} height={40}/>
        <h2 className='text-2xl font-extrabold text-[#68b4ec]'><span className='text-primary font-extrabold'>RASTER</span> AI</h2>
    </div>
    <ul className='flex gap-5 items-center text-lg'>
        <li className='hover:text-primary cursor-pointer'>Home</li>
    </ul>
     {!user? 
     <SignInButton mode='modal'>
        <Button>Get Started</Button>
    </SignInButton>: <UserButton/>}
    
    </div>
  )
}

export default Header