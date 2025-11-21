import React from 'react'

const Stats = () => {
  return (
    <div>
        <div className="container p-2">
          <div className="row p-5 stats-row">
            <div className="col-lg-6 col-md-12 p-6 order-lg-1 order-md-2 order-2 stats-text-col">
             <h1 className='fs-2'>Trust with confidence</h1><br/>
             <h3 className='fs-4'>Customer-first always</h3>
             <p className='text-muted'>
              That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.
             </p>
             <h3 className='fs-4'>No spam or gimmicks</h3>
              <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
               <h3 className='fs-4'>The Zerodha universe</h3>
               <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
              <h3 className='fs-4'>Do better with money</h3>
              <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
            </div>
             <div className="col-lg-6 col-md-12 ps-lg-5 pe-lg-5 ps-md-3 pe-md-3 ps-2 pe-2 order-lg-2 order-md-1 order-1 stats-image-col">
              <img src='media/images/ecosystem.png' className="img-fluid stats-img" style={{maxWidth:"85%"}}/>
              <div className="text-center p-5" >
                <a className="mx-3" style={{textDecoration:"none"}} href=''>Explore our products <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                <a style={{textDecoration:"none"}} href=''>Try kite demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Stats
