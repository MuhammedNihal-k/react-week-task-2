import React from "react";

function Parent(props){
    const cateory=props.category
    const items=props.item

    const hi=items.map((x)=><li key={x.id}>
        {x.name}:&nbsp;
        {x.calory}
    </li>)
    return(<>
    <h3>{cateory}</h3>
    <ol>{hi}</ol></>)
}
export default Parent
