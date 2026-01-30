import React from 'react'
import { useState } from 'react'


function CounterApp() {
 const [count, setCount] = useState(0)
   return (
     <div className="App">
       <h2>Counter App</h2>
       <h2>{count}</h2>
       
       <button onClick={()=>{setCount(count-1)}}>-</button>
       <button onClick={()=>{setCount(0)}}>reset</button>
       <button onClick={()=>{setCount(count+1)}}>+</button>
     </div>
   )
}

export default CounterApp