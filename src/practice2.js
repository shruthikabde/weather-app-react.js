import React, { useState } from "react";

function ChangeImage() {
     const [image, setImage] = useState(
          "https://cdn.pixabay.com/photo/2025/03/19/13/20/trees-9480700_1280.jpg"
     );  

     function changedImage() {
          setImage("https://cdn.pixabay.com/photo/2025/03/20/18/28/sunset-9483600_1280.jpg"); 
     }

     return (
          <>
               <h1>Click the button to change the image</h1>
               <img src={image}alt=""width={300} height={300}/>
               <br />
               <button onClick={changedImage}>Change Image</button>
          </>
     );
}

export default ChangeImage;