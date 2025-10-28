import { useState } from 'react'
import './css/body.css'
import logo1 from '../src/assets/atome-logo.svg'
import logo2 from '../src/assets/finn-logo.svg'
import logo3 from '../src/assets/ftlending-logo.png'
import logo4 from '../src/assets/happycash-logo.png'
import logo5 from '../src/assets/mabiliscash-logo.png'
import logo6 from '../src/assets/maya-logo.svg'
import logo7 from '../src/assets/mrcash-logo.svg'
import logo8 from '../src/assets/tala-logo.svg'
import logo9 from '../src/assets/ub-logo.svg'
import logo10 from '../src/assets/udloans-logo.svg'
import logo11 from '../src/assets/unobank-logo.png'

function Body() {
  const imgStyle = {
    margin: '1em'
  };

  return (
    <>
      <div className='welcome-text-container'>
        <h1>Welcome to your Bill Tracker</h1>
        <p>Please select your bill logo below to check your bill</p>
        <button className='get-started-button'>Get Started</button>
      </div>
      <div className='logo-page'>
        <div className='logos-container'>
          <div className='logos-first-row'>
            <a href='#'><img src={logo1} alt='Atome Logo' className='hoverimg' /></a>
            <a href='#'><img src={logo2} alt='Finn Logo' className='hoverimg' /></a>
            <a href='#'><img src={logo3} alt='FT Lending Logo' style={imgStyle} className='hoverimg' /></a>
            <a href='#'><img src={logo4} alt='Happy Cash Logo' style={imgStyle} className='hoverimg' /></a>
          </div>
          <div className='logos-second-row'>
            <a href='#'><img src={logo5} alt='Mabilis Cash Logo' style={imgStyle} className='hoverimg2' /></a>
            <a href='#'><img src={logo6} alt='Maya Logo' className='hoverimg2' /></a>
            <a href='#'><img src={logo7} alt='Mr Cash Logo' className='hoverimg2' /></a>
            <a href='#'><img src={logo8} alt='Tala Logo' className='hoverimg2' /></a>
          </div>
          <div className='logos-third-row'>
            <a href='#'><img src={logo9} alt='UB Logo' className='hoverimg3' /></a>
            <a href='#'><img src={logo10} alt='UD Loans Logo' className='hoverimg3' /></a>
            <a href='#'><img src={logo11} alt='Uno Bank Logo' style={imgStyle} className='hoverimg3' /></a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Body
