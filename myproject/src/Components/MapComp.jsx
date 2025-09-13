function MapComp(){
 const data =[
    {
        title: "Fronted Development",
        para: "A feront end developers specialization in the visible and i"
    },    
    
    {
        title: "Backend Development",
        para: "Back-end Development means writting on server - side soft..."
    },

    {
        title: "Database",
        para:"A database is an organized and electronically stored.."
    },
 ];
 
 return(
    <div>
        {data.map((value, i) =>(
            <div className="Card" key={i}>
                <img src="image 2.jpg" alt="image" width={500} />
                <h1>{value.title}</h1>
                <p>{value.para}</p>
            </div>
        ))





        }
    
    
    
    </div>
 )
}

export default MapComp;