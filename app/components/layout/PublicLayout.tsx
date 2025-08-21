import React from 'react'
import Navbar from './public-navbar'

export default function PublicLayout({children, className}: {children: React.ReactNode, className?: string}) {
  return (
    <div className={className}>
        <Navbar />
        {children}
    </div>
  )
}
