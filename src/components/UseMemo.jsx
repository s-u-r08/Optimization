import React from 'react'
import { useState,useMemo} from 'react';
const UseMemo = () => {
  const [count,setCount]=useState(0);
  const [input,setInput]=useState(0);

  function expensiveTask(num){
    console.log("Inside expensive Task")
    for(let i=0;i<=1000000000;i++){}
    return num*2
  }
  let doubleValue=useMemo(()=>expensiveTask(input),[input]);
  return (
    <div>
      <h3>UseMemo Example</h3>
      <button onClick={()=>setCount(count+1)}>Increment</button>

      <div>Count:{count}</div>

      <div>
        double:{doubleValue}
      </div>

      <input type="number"
      placeholder='enter number' 
      value={input}
      onChange={(e)=>setInput(e.target.value)}
      />
    </div>
  )
}

export default UseMemo