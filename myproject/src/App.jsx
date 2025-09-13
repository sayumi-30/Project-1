import Card from './Components/card';
import EffectComp from './Components/EffectComp';
import MapComp from './Components/MapComp';
import StateComp from './Components/StateCom';
import './index.css'

function App(){
  return(
    <div>
      {/* <StateComp/> */}
      {/* <div className='card'>
        <div className='hg'>

          <img className='Im'src='/image 2.jpg'/>
          <h1>Hello The Open University Sri Lanka </h1>
        </div>
      </div> */}
        <Card title="Hello Open University Of Sri Lanka" para="Welcome to React!" />
        <Card />
        <Card />
        <Card />
        {/* <MapComp /> */}
        {/* <EffectComp /> */}
    </div>
    
  )
} 

export default App;