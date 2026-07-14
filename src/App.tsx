import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import ButtonGallery from "./sections/ButtonGallery";

function App() {
    return (
        <BrowserRouter>
            <div className="relative min-h-screen bg-pm600">
                <div className="absolute inset-x-0 top-0 z-50">
                    <Navbar />
                </div>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/buttons" element={<ButtonGallery />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
