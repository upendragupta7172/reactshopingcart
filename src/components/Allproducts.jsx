import React, { useContext } from 'react'
import Datacontext from '../context/Datacontext'
import Videoplayer from './Videoplayer'
import Products from './Products'


const Allproducts = () => {
   const {products} = useContext(Datacontext)
  return (
    <div>
      <Videoplayer  src="https://www.apple.com/105/media/ww/iphone/family/2025/e7ff365a-cb59-4ce9-9cdf-4cb965455b69/anim/welcome3/large.mp4" />
      <Products items = {products}/>
    </div>
  )
}

export default Allproducts