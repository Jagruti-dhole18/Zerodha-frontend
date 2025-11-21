import { useState, useEffect } from 'react'
// import './App.css'
import HomePage from './landing_page/home/HomePage'
import Signup from './landing_page/signup/SignUp'
import AboutPage from './landing_page/about/AboutPage'
import PricingPage from './landing_page/pricing/PricingPage'
import ProductPage from './landing_page/products/ProductsPage'
import SupportPage from './landing_page/support/SupportPage'
import {BrowserRouter,Routes,Route, Navigate} from 'react-router-dom'
import Navbar from './landing_page/Navbar'
import Footer from './landing_page/Footer'
import NotFound from './landing_page/NotFound'
import Login from './landing_page/login/Login'

function App() {
  const [count, setCount] = useState(0)
 const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // No automatic redirect - let users navigate freely between frontend and dashboard

  return (
    <>
      <BrowserRouter>
      
      <Navbar  isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}/>
      
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
          <Route path='/about' element={<AboutPage/>}/>
           <Route path='/product' element={<ProductPage/>}/>
            <Route path='/pricing' element={<PricingPage/>}/>
             <Route path='/support' element={<SupportPage/>}/>
              <Route path='*' element={<NotFound/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
