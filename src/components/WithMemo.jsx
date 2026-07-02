import React from 'react'
import { useState } from 'react'
import { useMemo,useRef,useCallback,useEffect } from 'react'

const WithMemo = () => {
  const [count,setCount]=useState(0)
  const [text,setText]=useState("")
  const previousFunction=useRef(null)

 const expensiveCalculation = useCallback(() => {
  console.log("expensive calculation");

  let total = 0;
  for (let i = 0; i <= 1000000; i++) {
    total += i;
  }

  return total;
}, [count]);

  useEffect(()=>{
    if(previousFunction.current){
      if(previousFunction.current===expensiveCalculation){
        console.log("Function not re-created");
      }else{
       console.log("Function got re-created");
      }
    }
    else{
        previousFunction.current=expensiveCalculation;
      }
    
    },[expensiveCalculation]
  )

  // const result=useMemo(()=>expensiveCalculation(count),[count])

  return (
    <div>
      {/* <h2>Result:{result}</h2> */}
      <h3>UseCallback Example</h3>
      <button onClick={()=>setCount(count+1)}>Increase Count</button>
      <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
      <p>Count:{count}</p>
    </div>
  )
}

export default WithMemo