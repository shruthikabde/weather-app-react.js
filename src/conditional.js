let age=18
function Condition(){
     let a=100
     if(a<45){

     return(
          <>
               <h1>it is greater</h1>
          
          </>
     )}
     else{
          return(
               <>
               <h1>it is not greater</h1>
               </>

          )
     }
     
}

function Come(){
     let age=2
     let output
     if(age>18){
          output="you are eligible to vote"
     }
     else{
          output="you are not eligible to vote"
     }
          return(
               <>
               <h1>hello {output}</h1>
               </>
          )
     
}
function Something(){
     return(
          <>{(age>18)?<h1>true</h1>:<h1>false</h1>}
          </>
     )
}



export default Something 