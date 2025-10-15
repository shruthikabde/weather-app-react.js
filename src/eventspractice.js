import React from "react";
const color="red"
class Classeventpractice extends React.Component{
     clicks(){
          document.getElementById("but").style.backgroundColor = "yellow"
     }
     render(){
          return(
               <>
               <h1>class components events</h1>
               <button onClick={this.clicks} id="but">click me</button>
               
              </>
          )
     }}
     export default Classeventpractice