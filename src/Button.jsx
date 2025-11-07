// import React, { useState } from 'react'

// function Button() {
//     const[payment,setPayment]=useState("")
//     function rr(evenet){
//     setPayment(event.target.value)
//     }
//   return (
//     <div>
//         <p>payment:{payment}</p>
//        <select value={payment} onChange={rr}><option value="">onnum ila</option>
//        <option value="visa">visa</option>
//        <option value="moneytha">moneytha</option>
       
//        </select>
//         </div>
//    ) 
// }

// export default Button


// function Fruits() {
//     const fruits = ['Apple', 'Banana', 'Mango'];
  
//     return (
//       <ul>
//         {fruits.map((item) => (
//           <li>{item}</li>
// ))}
//       </ul>
//     );
//   }
//   export default Fruits

function Fruits() {
    const fruits = ['Apple', 'Banana', 'Mango'];
  
    return (
      <ul>
        {fruits.map((fruit, index) => {
        return  <li key={index}>{fruit}</li>
})}
      </ul>
    );
  }
  
  export default Fruits;
  
  