import React from 'react'
import Ccomponent from './Ccomponent';
import { useState } from 'react';

const UseCallback = () => {
  const [count,setCount]=useState(0);

  function handleClick(){
    setCount(count+1);
  }
  return (
    <div>
      <h3>UseCallback Example</h3>
      <div>
        Counts:{count}
      </div>
      <div>
        <button onClick={handleClick}>Increment</button>
      </div>
      <br></br>

      <div>
        <Ccomponent buttonName="Click me"
        handleClick={handleClick}/>
      </div>
    </div>
  )
}

export default UseCallback