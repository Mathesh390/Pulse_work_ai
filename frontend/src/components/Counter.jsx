import {useState,useEffect} from 'react';
function Counter() {
    const [count, setCount] = useState(0);
        function increment() {
        setCount(count + 1);
    }
        function decrement() {
            setCount(count - 1);
        }
        useEffect(() => {
        console.log('count has changed:', count);
    }, [count]);
    return(
        <div className="bg-white shadow-md p-6 hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <h3 className=" coltext-lg  font-bold py-2 px-4 bg-red-600 rounded">Counter Component</h3>
            <h3 className="text-xl font-semibold py-2 px-4 bg-gray-200 rounded ">Counter: {count}</h3>
            <button onClick={increment} className="bg-blue-500 text-white px-4 py-2 rounded h-10">
                Increment
            </button>
            <button onClick={decrement} className="bg-red-500 text-white px-4 py-2 rounded h-10">
                Decrement
            </button>
        </div>
    )
}
export default Counter;