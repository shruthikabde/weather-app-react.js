import React from "react";

class Hello extends React.Component{
     render(){
          return (
               <>
               <h1>wohooo!</h1>
               <p>Lucy had a cat named Whiskers who loved to play tricks. One day, Lucy found her shoes missing. She searched everywhere but couldn’t find them. Later, she saw Whiskers sitting on top of the wardrobe with her shoes.

                    Lucy scolded Whiskers, “You naughty cat!” Whiskers just purred and knocked one of the shoes down. Lucy couldn’t help but laugh at her mischievous pet.</p>


               <Haa />
               </>

         )
          
          

          
     
}
}

class Mee extends React.Component{
     render(){
          return(
               <>
                    <h1>hurray!</h1>
                    <p>An old man visits a doctor to seek treatment for the severe pain he has in his right leg. The doctor tells him that the pain is due to his age and that nothing can be done about it. The old man gets angry and questions the doctor's ability and expertise. When the doctor asks him why he feels that he is incapable, the old man replies that his left leg is as old as the right leg, but it has no pain at all. </p>


                     <Bye/>

               </>

          )
          


          }

     }




class Haa extends React.Component{
     render(){
          return(
               <>
                    <h1>Nice!!</h1>
                    <p>The hilarious story about the fly who forgot its name. It asked everybody but none were able to tell her. Suddenly it saw a leaf flying because of the air and remembered its name that it was a fly.</p>
                    <Mee />
               </>
          )
          
     }
}

class Bye extends React.Component {
     render() {
          return (
               <>
                    <div style={{ padding: "20px" }}>
                         <h2>Contact Form</h2>
                         <form style={{ maxWidth: "400px", margin: "auto" }}>
                              <input type="text" placeholder="Your Name" required style={{ display: "block", width: "100%", margin: "10px 0", padding: "8px" }} />
                              <input type="email" placeholder="Your Email" required style={{ display: "block", width: "100%", margin: "10px 0", padding: "8px" }} />
                              <textarea placeholder="Your Message" rows="4" required style={{ display: "block", width: "100%", margin: "10px 0", padding: "8px" }}></textarea>
                              <button type="submit" style={{ display: "block", width: "100%", margin: "10px 0", padding: "8px" }}>Submit</button>
                         </form>
                    </div>
                    <Footer/>
                    <br></br>
                    <br></br>
               </>

          )

     }
}

class Footer extends React.Component {
     render() {
          return (
               <>
                    <footer style={{ backgroundColor: "#367", color: "white", textAlign: "center", padding: "10px", position: "fixed", bottom: "0", width: "100%" }}>
                         &copy; 2025 Your Website | All Rights Reserved
                    </footer>
               </>
          )

     }
}

export default Hello;