import React, {useState} from "react";
function Counter(props){
    const [count,setCount]=useState(0);
    const increment=() =>{setCount(count +1);};
    const decrement= () => {setCount(count - 1);};
    return <div>
        <h2>Count:{count}</h2>
        Increment<button type="button"
        onClick={increment}>+</button>
        Decrement<button type="button"
         onClick={decrement}>-</button>
        
    </div>
}
export default Counter;