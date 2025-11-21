import React from 'react'
import './Education.css'

const Education = () => {
  return (
   <div>
      <div className="container mt-5">
        <div className="row education-row">
           <div className="col-lg-6 col-md-12 order-lg-1 order-md-2 order-2 education-image-col">
          <div className="row text-center">
            <div className="col-12">
            <img src='media/images/education.svg' alt='education' className='img-fluid education-img'/>
              </div>
          </div>
          </div>
          <div className="col-lg-6 col-md-12 ps-lg-5 pe-lg-5 ps-md-3 pe-md-3 ps-2 pe-2 order-lg-2 order-md-1 order-1 education-text-col">
           <h1 className='mb-3 fs-2'>Free and open market education</h1>
           <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
           <a style={{textDecoration:"none"}} href=''>Varsity <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
          
           <p className='mt-5'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
           <a style={{textDecoration:"none"}} href=''>TradingQ&A  <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Education
