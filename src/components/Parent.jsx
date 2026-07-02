import React from 'react'
import { useState,useMemo } from 'react'

// React.memo()
const Parent = () => {
  const [count,setCount]=useState(0)
  const user=useMemo(()=>({name:"jack",age:24}),[])
  console.log("Parent rendered")
  return (
    <div>
      <h2>Parent count:{count}</h2>
      <button onClick={()=>setCount(count+1)}>Increase Count</button>
      <Child user={user}/>
    </div>
  )
}
const Child=React.memo(({user})=>{
  console.log("Child rendered")
  return(
    <h2>User:{user.name}</h2>
  )
})

export default Parent