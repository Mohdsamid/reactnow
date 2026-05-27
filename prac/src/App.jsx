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

// Lec-2 25/06
// import React, { useState } from 'react'
// import Home from './assets/Home'
// const App = () => {
//   let [count,setCount]= useState(0)
//   function fun1(){
//     setCount(count+1)
//   }
//   return (
//     <div>
//       <h4>{count}</h4>
//       <button onClick={fun1}>click</button>
//       <Home/>
//     </div>
//   )
// }

// export default App

// Code 2
// import React, { useState } from 'react'

// const App = () => {
//   let[input,Setinput]= useState("")
//   let[data,SetData]= useState("")

//   function fun1(e){
//     // console.log(e.target.value);
//     Setinput(e.target.value)
//   }
//   function d(){
//     SetData(input)
//   }
//   return (
//     <div>
//       <h2>{input}</h2>
//       <input type="text" name="" id=""placeholder='Enter Your Name' onClick={fun1}/>
//       <button onClick={d}>Click Me!</button>
//       </div>
//       // <button on></button>
//   )
// }

// export default App

import React from 'react'
import './App.css'

const App = () => {
  let [input, SetInput] = useState(
    { name: "", email: "", passWord: "" })


  function fun1(e) {
    // console.log("hello");
    let { name, value } = e.target
    SetInput({ ...input, [name]: value })

    console.log(input);


    // console.log(e.target.value);


  }
  return (
    <div>
      <form action="">
        <input type="email" name="email" value={input.email} placeholder='Enter Your Email' onChange={fun1} /> <br />
        <input type="text" name="name" value={input.name} placeholder='Enter Your Name' onChange={fun1} /> <br />
        <input type="password" name="password" value={input.password} placeholder='Enter Your Password' onChange={fun1} /> <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App