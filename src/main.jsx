import { createRoot } from 'react-dom/client';
import Home from "./home";
import About from "./about";
import Contact from "./contact";
import { BrowserRouter, Route, Routes } from 'react-router-dom';

const root = createRoot(document.getElementById("root"));
root.render(
     <BrowserRouter>
       <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/about' element={<About />}/>
          <Route path='/contact' element={<Contact />}/>
       </Routes>
     </BrowserRouter>
);