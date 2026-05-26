//Lec-1 25/05

// import React from 'react'
// import { useState } from 'react'
// import './App.css'

// const App = () => {
//   let [count, setCount] = useState(0)
//   function fun1() {
//     setCount(++count)
//   }


//   function fun2() {
//     setCount(--count)
//   }



//   return (
//     <div>
//       <h1>Hello Guyss</h1>
//       <h2>{count}
//       </h2>

//       <button onClick={fun1}>Add</button>
//       < button onClick={fun2}>Remove</button>
//     </div>)

// }

// export default App

// Lec-2 26/05

// import React from 'react'
// import Home from './assets/Home'
// // import Section from './assets/Section'

// const App = () => {
//   let u = "Sammi"
//   return (
//     <div><Home data={u}/>
//     {/* <Section/> */}
//     </div>
//   )
// }
// export default App
import React, { useState } from 'react'
import Home from './assets/Home'
const App = () => {
  let [count,setCount]= useState(0)
  function fun1(){
    setCount(count+1)
  }
  return (
    <div>
      <h4>{count}</h4>
      <button onClick={fun1}>click</button>
      <Home/>
    </div>
  )
}

export default App