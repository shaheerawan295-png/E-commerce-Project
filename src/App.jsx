import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Signup from './components/Signup'
import Login from './components/Login'
import Home from './Home'
import AllProducts from './ProductPage/AllProducts'
import ProductDetailPage from './components/ProductDetailPage'
import WishlistDesign from './wishlist/WishlistDesign'
import Cart from "./components/Cart"
import ScrollToTop from './components/ScrollToTop'
function App() {
  return (
    <>
    <ScrollToTop />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/product' element={<AllProducts />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path='/product/:id' element={<ProductDetailPage />}/>
      <Route path='/wishlist' element={<WishlistDesign />}/>
      <Route path='/cart' element={<Cart />}/>
      </Routes>
    </>
  )
}
export default App
