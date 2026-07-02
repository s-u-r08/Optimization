import React from 'react'

const ChildComponent = React.memo(({buttonName,handleClick}) => {
  console.log("Child component rendered")
  return (
    <div>
      <button onClick={handleClick}>
        {buttonName}
      </button>
    </div>
  )
})

export default ChildComponent