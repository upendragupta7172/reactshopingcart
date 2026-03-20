

import React, { useContext } from 'react'
import { Link } from 'react-router'
import Shopbycategory from './Shopbycategory'
import Datacontext from '../context/Datacontext'
import { ToastContainer, toast, Bounce } from 'react-toastify';

const Products = ({ items }) => {
  const { addtocart } = useContext(Datacontext)

  return (
    <>
      <ToastContainer />
      <div className="container mt-4">
        <div className="row g-4">

          {items.map((item) => (
            <div className="col-md-3 mb-4     " key={item.id}>

              <div className="card h-100   shadow-sm">

                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.imgSrc}
                    className="card-img-top"
                    alt="product"
                  />
                </Link>

                <div className="card-body text-center">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text">₹{item.price}</p>
                  <button onClick={() =>  addtocart(item.title, item.id, item.price, item.imgSrc) }> 🛒 Add to cart</button>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </>
  )
}

export default Products