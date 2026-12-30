import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Discover from "./pages/Discover";
import Favorites from "./pages/Favorites";
import AI from "./pages/AI";

function App() {
  return (
    <BrowserRouter basename="/miette">
      <div className="magazine">

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/ai" element={<AI />} />
        </Routes>

        <footer className="magazine-footer">
          M I E T T E · RECIPES & INSPIRATION
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;