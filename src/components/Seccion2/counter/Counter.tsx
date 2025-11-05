import { useState } from "react";

interface CounterProps {
    counterProps:{
        counter:number
    }
}
export const Counter = ({counterProps}:CounterProps) => {
    
    const [counter = counterProps.counter, setCounter] = useState<number>(counterProps.counter);

    const counterIncrement = () =>{
        setCounter((c:number) => c + 1);
    }
    return (
        <>
            <div>Counter</div>
            <div className="flex gap-1">
                <button
                    onClick={()=>counterIncrement()}
                    className="btn bg-amber-300
                    hover:bg-amber-400 focus:outline-2 focus:outline-offset-2 
                    focus:outline-amber-400 active:bg-amber-500">
                    +{counter}
                </button>
            </div>
        </>
    );
};
