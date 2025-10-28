import { useState } from 'react'
import './css/navigation.css'

function Navigation() {
  return (
    <>
      <div className='navigation-container'>
        <h1><a href='#'>Bill Tracker</a></h1>
          <nav className='navigation'>
            <a href='#'>Home</a>
            <a href='#'>Payments</a>
          </nav>
      </div>
    </>
  )
}

export default Navigation
