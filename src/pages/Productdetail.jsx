import React from 'react'
import { items } from '../context/Data'
import Products from '../components/Products'
import { useParams } from 'react-router'


const Productdetail = () => {
  const { id } = useParams()
  const product = items.find(pro => pro.id == id)
  const relatedProducts = items.filter(
  (pro) => pro.category === product.category && pro.id != product.id
)
  console.log(product)
  return (
    <div>
      <div className="container mt-5">
        <div className='bg-black align-items-center text-white text-center d-flex flex-column '>
          <div className="d-flex bg-warning   justify-content-center p-3"  style={{ borderRadius: "20px", width: "300px",height:"300px" }}>
            <img style={{width:"300px "}} src={product.imgSrc} alt="" />
          </div>

          <div>
            {<h3>{product.title}</h3>
            }
            {<p>{product.description}</p>}
            <span>{product.price}</span>
          </div>
        </div>
        <h2 className='text-center mt-5'>Related products</h2>
        <Products items={relatedProducts}/>
        

      </div>
    </div>
  )
}

export default Productdetail