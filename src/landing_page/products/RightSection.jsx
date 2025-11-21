import React from 'react'

const RightSection = ({ imageURL, productName, productDesription, learnMore }) => {
  return (
     <div className="container mt-5">
      <div className="row products-row">
        <div className="col-lg-6 col-md-12 ps-lg-5 pe-lg-5 ps-md-3 pe-md-3 ps-2 pe-2 mt-lg-5 order-lg-1 order-md-2 order-2 products-text-col">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <a href={learnMore}>Learn More</a>
          </div>
        </div>
        <div className="col-lg-6 col-md-12 order-lg-2 order-md-1 order-1 products-image-col">
          <img src={imageURL} className="img-fluid products-img" />
        </div>
      </div>
    </div>
  )
}

export default RightSection
