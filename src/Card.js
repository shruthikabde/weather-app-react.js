import './Card.css';

function Card(p){
     return(
          <>
          
          <div className="card">

                    <img src={p.image} height={300} width={300} ></img>
               <h4>{p.title}</h4>
               <p>{p.paragraph}</p>
               <center>
               <button className="btn" >{p.view} about</button>
                    </center>
               
               </div></>
     )
     
     
}
let a = "A photographer is a professional who captures images using a camera, employing technical expertise, creativity, and composition skills to produce and preserve visual stories or record events"
let b ="A dancer is someone who moves their body rhythmically, often to music, to express emotions, tell stories, or entertain an audience, and can be a professional or a hobbyist. "
let c = "An artist is generally defined as someone who creates art, which can encompass various forms like painting, sculpture, music, writing, and more, using skill and creative . "



function Gallery(){
     
     return(
     <>
     <h1 className="heading">Cards</h1>
     <div className="cardcomp">
                    <Card image="https://cdn.pixabay.com/photo/2019/01/28/02/10/girl-taking-photo-3959468_1280.jpg " title="photographer" paragraph={a}/>
                    <Card image="https://cdn.pixabay.com/photo/2024/02/17/21/15/ai-generated-8580172_1280.jpg" title="Dancer" paragraph={b}  />
                    <Card image="https://media.istockphoto.com/id/1321486723/photo/japanese-man-spending-weekend-morning-painting-in-his-bedroom-at-home.jpg?s=1024x1024&w=is&k=20&c=neznkrEq5cy-rUpvhyruvTvEi0b0pUgpiz-NvkHixek=" title="Artist" paragraph={c}  />

                              </div>


                         </>
                         )

}

export default Gallery
     