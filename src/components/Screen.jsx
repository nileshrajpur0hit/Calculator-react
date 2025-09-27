import React from 'react'

const Screen = ({items,result}) => {
  return  <>
      <div className="screen" >{items}
        <p className='p-result'>{result}</p>
    </div>
  </>
}

export default Screen