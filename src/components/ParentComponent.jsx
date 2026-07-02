import React,{useState,useCallback} from 'react'
import ChildComponent from './ChildComponent'

const ParentComponent =() => {
  const [counter,setCounter]=useState(0)

  const handleClick=useCallback(()=>{
    setCounter(counter+1)
  },[])
  return (
    <div>
      <h3>React.Memo Example</h3>
      <div>
        Count:{counter}
        </div>
        <br/>
        <div>
          <button onClick={handleClick}>Click</button>
          </div>
           <br></br>
           <div>
          <ChildComponent buttonName="Click me" handleClick={handleClick}/>
            </div>
    </div>
  )
}

export default ParentComponent