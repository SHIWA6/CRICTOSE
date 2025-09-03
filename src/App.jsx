import { BrowserRouter, Routes, Route } from "react-router-dom";
import Matches from "./pages/Matches";
import Scorecard from "./pages/Scorecard";
import Appbar from "./pages/Appbar";
import Hype from "./pages/Hype"
import Home from "./Home";

export default function App() {
  return (
    <BrowserRouter>
      
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/Scorecard" element={<Matches />} />
        <Route path="/Scorecard/:id" element={<Scorecard />} />

        <Route path="/Hype" element= {<Hype></Hype>}></Route>
      </Routes>
    </BrowserRouter>
  );
}
