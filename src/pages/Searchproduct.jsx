import React from 'react'
import { items } from '../context/Data'
import Products from '../components/Products'
import { useParams } from 'react-router'


const Searchproduct = () => {
   const {term} = useParams()
   const searchproduct = items.filter(pro=>pro.title.toLowerCase().includes(term.toLocaleLowerCase()))
  return (
    <div>
      <Products items = {searchproduct}/>
    </div>
  )
}

export default Searchproduct