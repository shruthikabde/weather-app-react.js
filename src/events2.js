import React from "react"; 
function Great(name){
     const variable=(name)=>{
          alert(`hello , ${name}`)

     }
     return(
          <>
          <button onClick={()=>variable("shruthi")}>click</button>
               <button onMouseOver={() => alert("shruthi")}>onMouseOver</button>
          </>
     )
}

class Classevent extends React.Component{
     clicks(){
          alert("class component event executed")
     }
     render(){
          return(
               <>
               <h1>class components events</h1>
               <button onClick={this.clicks}>click me</button>
               
               <Great/></>
          )
     }}
export default Classevent 