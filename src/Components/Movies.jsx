import React, { useState } from 'react'
import {Movie} from './data'
const Movies = () => {
  const [movieList , setMovieList] = useState(Movie);
  const filterData = (cat)=>{
      setMovieList(Movie.filter((data)=>data.category == cat))
  }
  return (
    <>
    <div className='my-3' style={{width:'1000px' ,margin:'auto'}}>
      <div className='mx-auto text-center'>
         <button type="button" onClick={()=>setMovieList(Movie)} class="btn btn-outline-primary mx-3">All</button>
        <button type="button"onClick={()=>filterData("Comedy")} class="btn btn-outline-secondary mx-3">Comedy</button>
       <button type="button" onClick={()=>filterData("Horror")}class="btn btn-outline-success mx-3">Horror</button>
        <button type="button"onClick={()=>filterData("Historic")} class="btn btn-outline-danger mx-3">Historic</button>
      <button type="button"onClick={()=>filterData("Love")} class="btn btn-outline-warning mx-3">Love</button>
      <button type="button" onClick={()=>filterData("FamilyDrama")}class="btn btn-outline-info mx-3">Family Drama</button>
      <button type="button" onClick={()=>filterData("Mythology")}class="btn btn-outline-light mx-3">Mythology</button>
     
      </div>
       
    </div>
     <div style={{display:'flex',justifyContent:'center',alignItems:'center',flexWrap:'wrap',textAlign:'center',width:'1300px',margin:'auto'}}>
      {movieList.map((data)=> <div key={data.id}
     style={{maxWidth:'280px',textAlign:'center'}} >
        <div style={{padding:'10px'}} className='hovereffect'
        ><img src={data.poster_path} alt="" style={{width:'200px',height:'250px',border:'1px solid yellow',borderRadius :'10px',marginTop:'15px'}}/></div>
        <h5>{data.title}</h5>
        <h6>{data.release_data}</h6>
      </div>)}
    </div>
    </>
   
  )
}

export default Movies
