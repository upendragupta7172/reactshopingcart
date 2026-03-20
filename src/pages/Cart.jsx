import React, { useContext } from 'react'
import Datacontext from '../context/Datacontext'

const Cart = () => {
  const { cart } = useContext(Datacontext)
  console.log(cart)
  return (
    <div>
      <div className="container d-flex flex-wrap gap-3">
        {cart.map((pro) => <div key={pro.id}>

          {
            <div className="card d-flex flex-wrap" style={{ width: "18rem" }}>
              <img src={pro.imgSrc} className="card-img-top" alt="..." />
              <div className="card-body text-center">
                <h5 className="card-title">{pro.id}</h5>
                <button  onClick={() => addtocart(item.title, item.id, item.price, item.imgSrc)}>  Buy Now</button>
              </div>
            </div>

          }
        </div>)}
      </div>

    </div>
  )
}

export default Cart