import React from 'react'
import Screen from './Screen'
import Button from './Button'

const Background = ({items,result,btnNumbers}) => {
  return  <>
  <div className="background">
    <Screen items={items} result={result}/>
    <Button btnNumbers={btnNumbers} />
          
         </div>
  </>
}

export default Background