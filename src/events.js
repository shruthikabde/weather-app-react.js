function Events(){

     function events(){
          alert("sucessfully submited")
          // document.writeln("hello")
     }
     function Add(){
          // alert("hello")
          document.getElementById("but").style.backgroundColor="yellow"
     }
     function Sub(){
          alert("hehehe")
     }
     function Mul(){
          document.writeln("how r u")
     }
     return(
          <>
          <h1>events in react js</h1>
          <button onClick={events}>click</button>
          <button onDoubleClick={Add} id="but">ondoubleclick</button>
               <button onMouseOver={Sub} >onmouse over</button>
               <button onMouseDown={Mul}>onmouse down</button>
               <button onContextMenu={events}>click</button>

          
          
          </>
     )
}
export default Events