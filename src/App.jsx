import { Routes, Route } from "react-router-dom";
import Home from './Components/Home';
import About from "./Components/About";
import Contact from "./Components/Contact";

export default function App() {
  return(
    <>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/About" element={<About/>} />
      <Route path="/Contact" element={<Contact/>} />
    </Routes>
    </>
  )
}