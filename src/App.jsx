import {  Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Agence from "./pages/Agence";
import Project from "./pages/Project";
import Nav from "./componets/navbar/Nav";
import Fullscreen from "./componets/navbar/Fullscreen";




const App = () => {
 
  return <div className="overflow-x-hidden" >
   
   <Nav/>
 <Fullscreen />
      <Routes>
      <Route  path="/" element={<Home/>}/>
      <Route path="/agence" element={<Agence/>}/>
      <Route path="/project" element={<Project/>}/>

    </Routes> 
  </div>
};

export default App;
