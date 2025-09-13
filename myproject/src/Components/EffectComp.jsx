import {useEffect, useState} from"react"

function EffectComp(){
    const[value, setValue] = useState(0);
    const[count, setCount] = useState(0);
    
    
    useEffect(() =>{
        document.title = `${value}`;

    });
    useEffect(() =>{
        setTimeout(() =>{
            setCount(count+1);
        }, 500);

        });
        return(
            <div>
                <button onClick={()=>

    setValue(value+1)}>Increase</button>
            <button onClick={()=>
    setValue(value-1)}>Decrease</button>
        <h2>count:{count}</h2>            
                      
            </div>
        )
    
}

export default EffectComp;
