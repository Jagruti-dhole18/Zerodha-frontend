import React from 'react'

const Awards = () => {
  return (
    <div>
      <div className="container mt-5">
        <div className="row">
          <div className="col-lg-6 col-md-12 order-lg-1 order-md-2 order-2">
            <img src='media/images/largestBroker.svg' className="img-fluid awards-img"/>
          </div>
           <div className="col-lg-6 col-md-12 ps-lg-5 pe-lg-5 ps-md-3 pe-md-3 ps-2 pe-2 mt-2 order-lg-2 order-md-1 order-1">
            <h1>Largest stock broker in India</h1>
            <p className='mb-4'>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in :</p>
          <div className="row">
            <div className="col-6">
            <ul>
            <li>Futures and Options</li>
            <li> Commodity derivatives</li>
            <li>Currency derivatives</li>
          </ul>
            </div>
            <div className="col-6">
            <ul>
            <li>stocks & IPO's</li>
            <li>Direct mutual funds</li>
            <li>Bonds and Govt. Securities</li>
          </ul>
            </div>
          </div>
          <img src='\media\images\pressLogos.png' style={{width:"90%"}}/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Awards
