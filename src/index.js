import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Hey from './hii';
import hello from './hello';
import reportWebVitals from './reportWebVitals';
import Hello from './hello';
// import Nav from './nav';
import Gallery from './Card';
import Card from './Card';
import Condition from './conditional';
import Come from './conditional';
import Something from './conditional';
import Events from './events';
import Great from './events2';
import Classevent from './events2';
import Classeventpractice from './eventspractice';
import Eve from './practice';
import ChangeImage from './practice2';
import Change from './change';
import Change1 from './change';
import Bootstap from './Bootstap';
import Nav1 from './nav1';
import Main from './nav1';
import Home from './Home';
import Product from './propsdrilling';
import Hoi from './Hoi';
import Weather from './weather';

const root = ReactDOM.createRoot(document.getElementById('root'));

function Form(){
  let a=100
  return(
    <>
    <h1>{a}</h1>
    <fieldset>
    <form>
      <label for="name">Name:</label>
      <br></br>
      <input type="text"></input>
      <br></br>
      <label for="email">Email:</label>
      <br></br>
      <input type="email"></input>
      <br></br>
      <label for="Gender">Gender:</label>
      <br></br>
      <input type="radio" value="Male"  name="Gender" ></input>
      <label for="gender">Male</label>
        <input type="radio" id="Female" name="Gender" value="Female"></input>
       <label for="gender">Female</label>
       <br></br>
       <textarea name="message" rows="4" cols="50"></textarea>
    
      <br></br>
      <button type="submit">Submit</button>
      </form>
    </fieldset> 
    </> 
  )
}


root.render(
  <React.StrictMode>
    {/* <Form/> */}
    {/* <Hey/>
    <Hello/> */}
    {/* <Nav/> */}
   {/* <Gallery/> */}
   {/* <Condition/> */}
   {/* <Come/> */}
   {/* <Something/> */}
    {/* <Events/> */}
    {/* <Great/> */}
    {/* <Classeventpractice/> */}
    {/* <Eve/> */}
    {/* <ChangeImage/> */}
    {/* <Change1/> */}
    {/* <Bootstap/> */}
    {/* <Nav1/> */}
    {/* <Main/> */}
    {/* <Product/> */}
    {/* <Hoi/> */}
    <Weather/>
  </React.StrictMode>
); 

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
