import{useState,useEffect} from 'react'


// function Poda() {
//   const [count,setCount]=useState(0)
//   const[color ,setColor]=useState("green")
//   function add(){
//     setCount(c=>c+1
     
    
//     )
//   }
//   function evide(){
//     setColor(c=>c==="green"?'red':'green')
//   }
//     useEffect(()=>{
//       document.title=` count:${count}${color}`
//     },[count,color])
//   return (
//     <>
//   <p style={{ color }}>{`count: ${count}`}</p>
//   <button value={count} onClick={add}>Button</button>
//   <br />
//   <button onClick={evide}>color change</button>
//   </>
//   )
// }

// export default Poda

// fetch

// import React,{useState, useEffect} from 'react'

// function Poda() {

//   const [data, setData] = useState([])

//   useEffect(()=>{
//     fetch("https://dummyjson.com/quotes")
//     .then((data)=> data.json())
//     .then((value)=> {
//       return setData(value.quotes.slice(0,10))
//     })
//   },[])
  
//   return (
//     <div>
//       <ol>
//         {data.map((x)=>(
//            <li>{x.quote}</li>
//         ))}
//       </ol>
//     </div>
//   )
// }

// export default Poda
import React from 'react'

function Poda() {
  const[Data,setData]=useState([])
  useEffect(()=>{
    fetch("https://dummyjson.com/quotes" )
    .then((data)=>data.json())
    .then((value)=>{
      console.log(value.quotes.slice(0,10));
      return setData(value.quotes.slice(0,10))
      
    },)
  })
  return (
    <div>
      {

        Data.map((item)=>{
          return <li>{item.quote.slice(0,10)}</li>
        })
      }
    </div>
  )
}

export default Poda
