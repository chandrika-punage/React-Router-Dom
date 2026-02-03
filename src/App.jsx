import axios from 'axios'
import { useState } from 'react'

const App = () => {

  //   const [useNum,setUseNum]=useState(10)
  //   const [useUserName,setUseUserName]=useState("Chandu")

  //   function changeNum(){

  //     setUseNum(useNum +1)
  //     // console.log("clicked")
  //     setUseUserName("Akshay")
  //   }

  //   return (
  //     <div>
  //       <h1>The number is {useNum} <br/> The User Name is {useUserName}</h1>
  //       <button onClick={changeNum}>Click</button>
  //     </div>

  //   )


  // const [num,useNum]=useState(0)

  // const increase=()=>{
  //   useNum(num+1)
  //   // console.log("increase")
  // }

  // const decrease=()=>{
  //   useNum(num-1)
  //   // console.log("decrease")
  // }

  // const IncreBy5=()=>{
  //   useNum(num+5)
  // }

  // return (
  //   <div>

  //     <h1>{num}</h1>
  //     <button onClick={increase}>Increase</button>
  //     <button onClick={decrease}>Decrease</button>
  //     <button onClick={IncreBy5}>Increase By 5</button>

  //   </div>
  // )


  // const [num,useNum]=useState({user:"Chandu",age:22})

  // const Change=()=>{
  //   const newNum={...num}
  //   newNum.user="Akshay"
  //   newNum.age=25
  //   // console.log("btn")
  //   useNum(newNum)
  // }

  // return (
  //   <div>
  //     <h1>{num.user},{num.age}</h1>
  //     <button onClick={Change}>Click</button>
  //   </div>
  // )


  // const [usenum,setNum]=useState([10,20,30])

  // const addNum=()=>{
  //   const newArr=[...usenum]
  //   newArr.push(40)
  //   setNum(newArr)
  // }

  // return (
  //   <div>
  //     <h1>{usenum}</h1>
  //     <button onClick={addNum}>Click</button>

  //   </div>
  // )


  // const submitHandler=(e)=>{
  //   e.preventDefault()
  //   console.log("Form Submitted")
  // }


  // const [title,setTitle]=useState('')


  // return (
  //   <div>
  //     <form onSubmit={(e)=>{
  //       submitHandler(e)
  //     }}>
  //       <input type='text' 
  //       placeholder='Enter Your Name'
  //       value={title}

  //       onChange={(e)=>{
  //         setTitle(e.target.value)
  //       }}
  //       />

  //       <br/>
  //       <button>Submit</button>
  //     </form>
  //   </div>
  // )


  //   const getData = async () => {
  //   try {
  //     const res = await fetch('https://jsonplaceholder.typicode.com/users')
  //     const data = await res.json()
  //     console.log(data)
  //   } catch (err) {
  //     console.log(err)
  //   }
  // }



  // return (
  //   <div>
  //       <button onClick={getData}>Get Data</button>
  //     </div>
  //   )


  // const getData=async()=>{

  //   const res=await axios.get('https://jsonplaceholder.typicode.com/todos/1')
  //   console.log(res.data)


  // }


  //   const getData = async () => {
  //   try {
  //     const res = await fetch('https://jsonplaceholder.typicode.com/users')
  //     const data = await res.json()
  //     console.log(data)
  //   } catch (err) {
  //     console.log(err)
  //   }
  // }


  // return (
  //   <div>
  //     <button onClick={getData}>GetData</button>
  //   </div>
  // )


  //Usingg Fetch

  // const getData=async ()=>{
  //   const res=await fetch('https://jsonplaceholder.typicode.com/todos/1')
  //   const data=await res.json()
  //   console.log(data)
  // }
  // return (
  //   <div>
  //     <button onClick={getData}>Click</button>
  //   </div>
  // )


  //using Axios

  const [Data,setData]=useState([])

  const getData = async () => {
    const res = await axios.get('https://jsonplaceholder.typicode.com/users')

    setData(res.data)

  }

  return (
    <div>
      <button onClick={getData}>Click</button>
      <div>
        {Data.map(function(ele,idx){
          return <h3>Hello, {ele.name} {idx}</h3>
        })}
      </div>
    </div>
  )

}



export default App