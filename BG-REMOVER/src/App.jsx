
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import UploadImage from "./components/UploadImage";
import About from "./pages/About";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [imageFile, setImageFile] = useState(null);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route
          path="/remove-bg"
          element={
            <UploadImage
              imageFile={imageFile}
              setImageFile={setImageFile}
            />
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
