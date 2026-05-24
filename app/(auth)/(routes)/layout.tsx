import { Logo } from '@/components/Logo'
import React from 'react'

export default function LayoutAuth({children}: {children: React.ReactNode}) {
  return (
    <div className='flex flex-col justify-center h-full items-center'>
      <Logo />
      <h1 className='text-2xl my-2'>
        Welcome to my Dashboard
      </h1>
      <h2 className='text-2xl mb-3'>Dimension Dashboard</h2>


      {children}
    </div>
  )
}
