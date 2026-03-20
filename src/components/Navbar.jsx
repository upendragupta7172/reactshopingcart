// import React, { useContext, useState } from 'react'
// import { Link, useNavigate } from 'react-router'
// import { FaAmazon } from "react-icons/fa";
// import { CiSearch } from "react-icons/ci";

// import { FaCartShopping } from "react-icons/fa6";
// import Datacontext from '../context/Datacontext';


// const Navbar = () => {
//   const {cart}= useContext(Datacontext)
//    const[search ,setsearch] = useState()
//    const navigate =  useNavigate()
//    const handlesubmit = (e)=>{
//     e.preventDefault()
//     navigate(`/product/search/${search }`)
//     setsearch("")
//    }
//   return (
//     <div>

//       <div className=" d-flex p-2 justify-content-around ">
//         <Link to={'/'}>
//           <FaAmazon />
//           <span>Amazon</span>
//         </Link>
//         <form action="" onSubmit={handlesubmit}>
//           <input type="text" placeholder='search item' value={search} onChange={(e)=>setsearch(e.target.value)}  />
//             <span><CiSearch />
//             </span>
//         </form>
//         <ul className='d-flex gap-3'>
//           {['mobiles','laptops','tablets' ,'watches'].map((category)=>(<li key={category}>
//             <Link  to={`/product/category/${category}`}>{category}</Link>
//           </li>))}
//         </ul>

//         {/* cart */}
//       <Link to={'/cart'} type="button" className="btn btn-primary position-relative">
//  <FaCartShopping />
//  {/* cart number  code start here */}
// {cart.length>0 && 
// <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
//     {cart.length}
//     <span className="visually-hidden">unread messages</span>
//   </span>}

//   {/* cart number  code end  */}
  
// </Link>
//       </div>

//     </div>
//   )
// }

// export default Navbar






import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { FaAmazon } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import Datacontext from '../context/Datacontext';

const Navbar = () => {
  const { cart } = useContext(Datacontext)
  const [search, setsearch] = useState("")
  const navigate = useNavigate()

  const handlesubmit = (e) => {
    e.preventDefault()
    navigate(`/product/search/${search}`)
    setsearch("")
  }

  return (
    <nav className="container  navbar navbar-expand-lg bg-light px-3">

      {/* Logo */}
      <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
        <FaAmazon size={24} />
        <span>Amazon</span>
      </Link>

      {/* Toggle button (mobile) */}
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navbar content */}
      <div className="collapse navbar-collapse" id="navbarContent">

        {/* Search */}
        <form className="d-flex mx-auto my-2 my-lg-0" onSubmit={handlesubmit}>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search item"
            value={search}
            onChange={(e) => setsearch(e.target.value)}
          />
          <button className="btn btn-outline-primary">
            <CiSearch />
          </button>
        </form>

        {/* Categories */}
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
          {['mobiles', 'laptops', 'tablets', 'watches'].map((category) => (
            <li className="nav-item" key={category}>
              <Link className="nav-link" to={`/product/category/${category}`}>
                {category}
              </Link>
            </li>
          ))}
        </ul>

        {/* Cart */}
        <Link to="/cart" className="btn btn-primary position-relative ms-3">
          <FaCartShopping />

          {cart.length > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cart.length}
            </span>
          )}
        </Link>

      </div>
    </nav>
  )
}

export default Navbar