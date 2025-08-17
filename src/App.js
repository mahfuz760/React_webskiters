import { Routes, Route } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './App.css';
import "./style.css"


import Home from './componenet/Home';


function App() {
  return (
    <>
    
      <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        
    </>
  );
}

export default App;
