import React, { useState, useEffect } from 'react'

const Debounce = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedValue, setDebouncedValue] = useState('')

  useEffect(() => {

    const handler = setTimeout(() => {
      setDebouncedValue(searchTerm)
    }, 500)

    return () => {
      clearTimeout(handler)
    }
  }, [searchTerm])

  return (
    <div>
      <h3>Debounce Example</h3>
      <input
        type="text"
        placeholder="Type something..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <p>Immediate Value: {searchTerm}</p>
      <p>Debounced Value: {debouncedValue}</p>
    </div>
  )
}

export default Debounce