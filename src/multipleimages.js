import React, { useState } from "react";

function Change1() {
     // const [image, setImage] = useState("https://cdn.pixabay.com/photo/2025/03/17/14/43/bird-9476034_1280.png" );

     // let change = () => {
     //      if (currentImage === "image1") {
     //           setCurrentImage("image2");
     //      } else if (currentImage === "image2") {
     //           setCurrentImage("image3");
     //      } else {
     //           setCurrentImage("image1");
     //      }
     // };
     // function changedImage() {
     //      let img =()=>{
     //           if (image == true) {
     //                setImage("")
     //      }
     //           ("https://media.istockphoto.com/id/512150982/photo/pink-cherry-blossom-flower.webp?a=1&b=1&s=612x612&w=0&k=20&c=GOMOZKgM2wCEhMqv07fJCUhA5lsp3DFkZ5zj9_74Ixs=")
     //      if (image==true) {
     //           img1 = "https://cdn.pixabay.com/photo/2025/03/17/14/43/bird-9476034_1280.png";
     //      } else if{
     //           img1 = "https://images.unsplash.com/photo-1460039230329-eb070fc6c77c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Zmxvd2Vyc3xlbnwwfHwwfHx8MA%3D%3D";
     //      }
     //      else{
     //           img1 ="https://images.unsplash.com/photo-1505129013025-ecf8f0168373?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZsb3dlcnN8ZW58MHx8MHx8fDA%3D"
          }
          setImage();
     

     return (
          <>
               <h1>Click the button to change the image</h1>
               <img src="https://cdn.pixabay.com/photo/2025/03/17/14/43/bird-9476034_1280.png"  alt="" width={300} height={300} />
               <br />
               <button onClick={changedImage}>Change Image</button>
          </>
     );


export default Change1;