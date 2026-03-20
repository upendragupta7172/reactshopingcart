// // import React from 'react'
// // import "slick-carousel/slick/slick.css";
// // import "slick-carousel/slick/slick-theme.css";
// // import Slider from 'react-slick';
// // import  { trendingProducts } from '../context/Data';


// // const Trendingslider = ()=> {
// //   const settings = {
// //     dots: false,
// //     infinite: true,
// //     slidesToShow: 3,
// //     slidesToScroll: 1,
// //     autoplay: true,
// //     speed: 2000,
// //     autoplaySpeed: 2000,
// //     cssEase: "linear",
// //     arrows:false
// //   };
// //   return (
// //     <>
// //     <div>
// //         <Slider {...settings}>
// //             {trendingProducts.map((pro,index)=> <div>
// //                 <div key={index}>
// //                     <img style={{width:"100px",height:"100px"}} src={pro.image} alt="" />

// //                 </div>
// //             </div>)}
// //         </Slider>
// //     </div>
// //     </>
// //   );
// // }

// // export default Trendingslider;


// import React from 'react'
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Slider from 'react-slick';
// import { trendingProducts } from '../context/Data';

// const TrendingSlider = () => {  

//   const settings = {
//     dots: false,
//     infinite: true,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed: 2000,
//     autoplaySpeed: 2000,
//     cssEase: "linear",
//     arrows: false
//   };

//   return (
//     <div>
//       <Slider {...settings}>
//         {trendingProducts.map((pro, index) => (
//           <div key={index}>
//             <img
//               style={{ width: "100px", height: "100px" }}
//               src={pro.image}
//               alt=""
//             />
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// }

// export default TrendingSlider;