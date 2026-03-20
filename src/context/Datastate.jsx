import React, { useState } from 'react'
import Datacontext from './Datacontext'
import { items } from './Data'
 import { ToastContainer, toast ,Bounce } from 'react-toastify';

 const Datastate = (props) => {
   const [products, setproduct] = useState(items)
   const [cart, setcart] = useState([])
   
   const addtocart = (id,title,price , imgSrc)=>{
     const obj = {  id,title,price , imgSrc }
     
     setcart([...cart ,obj ])
     toast('🛒 added to  cart ', {
     position: "top-right",
     autoClose: 2000,
     hideProgressBar: false,
     closeOnClick: false,
     pauseOnHover: true,
     draggable: true,
     progress: undefined,
     theme: "light",
     transition: Bounce,
     });
      }

      console.log(cart)
  return (
    <div>
      <Datacontext.Provider value={{products, setproduct , cart, setcart ,addtocart}}>
        {props.children}
      </Datacontext.Provider>
    </div>
  )

}

export default Datastate