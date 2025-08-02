import "./counter.css"

export default function Counter({ name, count, onCountChange }) {
    const increment = () => {
        onCountChange(name, count + 1);
    }

    const decrement = () => {
        if (count > 0) {
            onCountChange(name, count - 1);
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