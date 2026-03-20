import React from 'react'
// router setup
import { BrowserRouter as Router ,Routes,Route } from 'react-router' 
import Navbar from './components/Navbar'
import Allproduc  from './components/Allproducts'
import Cart from './pages/Cart'
import Productdetail from './pages/Productdetail'
import Productbycategory from './pages/Productbycategory'
import Searchproduct from './pages/Searchproduct'
// import  Trandingslider  from './components/Trandingslider'

import Login from './pages/Login'


const App = () => {
  return (
   <Router>
    <Navbar/>

    {/* <header>
        <Show when="signed-out">
          <SignInButton />
          <SignUpButton />
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
     */}

    <Routes>
      <Route  path='/' element = {<Allproduc/>}/>
        <Route  path='/cart' element = {<Cart/>}/>
         <Route  path='/product/:id' element = {<Productdetail/>}/>
          <Route  path='/product/category/:cat' element = {<Productbycategory/>}/>
             <Route  path='/product/search/:term' element = {<Searchproduct/>}/>
             <Route path="/login" element={<Login />} />


    </Routes>
    {/* <Trandingslider/> */}
    
   </Router>
  )
}

export default App