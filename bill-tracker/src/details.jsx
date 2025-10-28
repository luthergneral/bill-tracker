import { useState } from 'react'
import './css/details.css'

function Details() {
  const [selectedBill, setSelectedBill] = useState(null)

  return (
    <>
    <div className='details-page-container'>
      <div className='details-text-container'>
          <h1>Loan Details</h1>
          <p>Loan App Name Here</p>
      </div>
      <div className='details-container'>
        <div className='details-item'>
          <h2>Monthly</h2>
          <p>₱xx,xxx</p>
        </div>
        <div className='details-item'>
          <h2>Due Dates</h2>
          <p>MM/DD/YYY</p>
        </div>
        <div className='details-item'>
          <h2>Balance</h2>
          <p>₱xx,xxx</p>
        </div>
      </div>
    </div>
    </>
  )
}

export default Details
