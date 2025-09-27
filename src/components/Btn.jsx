import React from 'react'

const Btn = ({btnNumbers}) => {
  return  <>
  
   {btnNumbers.map((btnmap,idx)=>(
        <button onClick={() => btnmap.action(btnmap.values)}  className={`all-btn ${btnmap.className}`} key={idx}>{btnmap.values}</button>
    ))}
  </>
}

export default Btn