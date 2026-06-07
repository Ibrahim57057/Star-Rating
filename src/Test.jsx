import React, { useState } from "react";
import StarRating from "./StarRating";
 export default function Test(){

    const [movieRating, setMovieRating] = useState(0);
    return (
       <div>
         <StarRating color="blue" onSetRating = {setMovieRating}/>
        <p>This movie was rated {movieRating}</p>
       </div>
    ) 
}
