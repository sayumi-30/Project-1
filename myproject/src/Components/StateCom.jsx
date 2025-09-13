import {useState }from "react";
function StateComp(){
    const[value, setValue] = useState(0);

    return(
        <div>
            <h1>{value}</h1>
            <button onClick={() =>setValue(value + 1)}>Increase</button>
        <button onClick={() => setValue(value - 1)}>Decrease</button>
        </div>
    );


}

export default StateComp;