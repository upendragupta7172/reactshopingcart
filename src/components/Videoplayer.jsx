import React from 'react'

const Videoplayer = ({src}) => {
  return (
   <>
   <div className=" container video-container h-100">
    <video style={{width :"100%"}} src = {src}  autoPlay loop muted playsInline/>
   </div>
   </>
  )
}

export default Videoplayer