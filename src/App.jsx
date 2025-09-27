 import React, { useState } from 'react'
import Background from './components/Background';
 
 
 
 const App = () => {

  
  
    const [items, setitems] = useState('') ;
    const [result, setresult] = useState("")
  
    const btnNumbers = [
        {values: "CE" , action: ClearAll , className: "ce-btn"},
        {values: "**" , action: NormalTxt  , className: "operator-btn"},
       {values: "/", action: NormalTxt  , className: "operator-btn"},
       { values: "*" , action: NormalTxt  , className: "operator-btn"},
        {values: "+" , action: NormalTxt  , className: "operator-btn"},
        {values: "-" , action: NormalTxt  , className: "operator-btn"},
        {values: "1" , action: NormalTxt  , className: "simple-btn"},
        {values: "2" , action: NormalTxt  , className: "simple-btn"},
        {values: "3" , action: NormalTxt  , className: "simple-btn"},
        {values: "4" , action: NormalTxt  , className: "simple-btn"},
        {values: "5" , action: NormalTxt  , className: "simple-btn"},
        {values: "6" , action: NormalTxt  , className: "simple-btn"},
        {values: "7" , action: NormalTxt  , className: "simple-btn"},
        {values: "8" , action: NormalTxt  , className: "simple-btn"},
        {values: "9" , action: NormalTxt  , className: "simple-btn"},
        {values: "Clear", action: ClearTxt  , className: "clear-btn"},
        {values: "0" , action: NormalTxt  , className: "simple-btn"},
        {values: "=" , action: EqualsTo  , className: "equal-btn"},
    ];

    function NormalTxt(val){
       
      setitems((prev) => prev + val)
      setresult("");
    }
    function ClearTxt(val){
       console.log(items);
       
    }
    function ClearAll(){
      setitems("");
      setresult("")
    }

    function EqualsTo() {
      try {
        const ans = Function(`"use strict"; return (${items})`)();
        setresult(ans);
      } catch {
        setresult("Error");
      }
      setitems("");
    }


   return  <>
      <div className="main-background">
        <Background items={items} result={result} btnNumbers={btnNumbers}/>
      </div>
   </>
 }
 
 export default App