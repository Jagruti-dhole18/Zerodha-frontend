import React from 'react'

const Pricing = () => {
  return (
    <div>
      <div className="container mb-5">
        <div className="row pricing-row">
          <div className="col-lg-4 col-md-12 mb-4">
           <h1 className='mb-3 fs-2'>Unbeatable pricing</h1>
           <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
           <a style={{textDecoration:"none"}} href=''>See Pricing <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div className="col-lg-2 col-md-0">
    
          </div>
          <div className="col-lg-6 col-md-12 pricing-cards">
          <div className="row text-center">
            <div className="col p-3 border">
              <h1 className='mb-3'><i className="fa fa-inr" aria-hidden="true"></i>0</h1>
              <p>Free equity delivery and direct mutual funds</p>
            </div>
             <div className="col p-2 border">
               <h1 className='mb-3'><i className="fa fa-inr" aria-hidden="true"></i>20</h1>
              <p>Intraday and F&O</p>
             </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing
