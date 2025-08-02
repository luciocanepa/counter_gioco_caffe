import { useState } from 'react'
import "./counter.css"

export default function Counter({ name }, initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    const increment = () => {
        setCount(count + 1);
    }

    const decrement = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    return (
        <div className="counter">
            <h1 className="counter-name">{name}</h1>
            <button className="counter-button" onClick={increment}>+</button>
            <h1 className="counter-count">{count}</h1>
            <button className="counter-button" onClick={decrement}>-</button>
        </div>
    )
}