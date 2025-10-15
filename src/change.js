import React, { useState } from "react";

function Change1() {
     const [image, setImage] = useState(false);  

     function changedImage() {
          setImage(!image);
          
     }

     return (
          <>
               <h1>Click the button to change the image</h1>
               <img src={image?"https://cdn.pixabay.com/photo/2025/03/17/14/43/bird-9476034_1280.png" :"https://cdn.pixabay.com/photo/2022/04/10/15/11/greylag-goose-7123574_1280.jpg"}alt=""width={300} height={300}/>
               <br />
               <button onClick={changedImage}>Change Image</button>
          </>
     );
}

export default Change1;