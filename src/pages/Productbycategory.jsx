import React from 'react'
import Videoplayer from '../components/Videoplayer'
import Products from '../components/Products'
import { useParams } from 'react-router'
import { items, Videos } from '../context/Data'

const Productbycategory = () => {
  const {cat} =  useParams()
  const  videocategory = Videos.find(vid=>vid.category.toLowerCase() === cat.toLocaleLowerCase())
    const  productscategory = items.filter(pro=>pro.category.toLowerCase() === cat.toLocaleLowerCase())

  return (
    
    <div>
      <Videoplayer   src={videocategory.url}/>
      <Products  items={productscategory}/>

    </div>
  
  )
}

export default Productbycategory