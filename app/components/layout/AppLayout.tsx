import React from 'react'
import Navbar from './app-navbar'

export default function AppLayout({children}: {children: React.ReactNode}) {
  return (
    <div>
        <Navbar />
        {children}
    </div>
  )
}
