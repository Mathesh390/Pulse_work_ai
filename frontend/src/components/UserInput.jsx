import React from 'react'
import {useState,useEffect} from 'react'
export const UserInput = () => {
    const [value, setValue] = useState('')
    useEffect(() => {
        console.log(value)
    }, [value])
  return (
    <div>
        <h3 className="text-lg font-bold py-2 px-4 bg-gray-200 rounded">User Name</h3>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter your text here"
      />
      <p>{value}</p>
    </div>
  )
}
export default UserInput