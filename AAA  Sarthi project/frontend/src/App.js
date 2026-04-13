import {  Routes, Route } from "react-router-dom";
import Home from "./component/Home";
import Login from "./component/Login";
import Register from "./component/Register";
import Franchise from "./component/Franchise";
import About from "./component/About";
import Product from "./component/Product";
import Contact from "./component/Contact";
import Legal from "./component/Legal";
import Media from "./component/Media";
function App() {
  return (
    <div>
    <Routes>
                  <Route path="/" element= {<Home/>} />
                  <Route path="/login" element={ <Login />} />
                  <Route path="/register" element={ <Register/>} />
                  <Route path="/franchise" element={<Franchise /> }/>
                  <Route path="/about" element={<About/>}/>
                  <Route path="/product" element={<Product/>} />
                  <Route path="/contact" element={<Contact/>} />
                  <Route path="/legal" element={<Legal/>} />
                  <Route path="/media" element={<Media/>} />
       </Routes>
      
    </div>
  );
}

export default App;
