import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cards from "./components/Cards";
import Combo from "./components/Combo";
import EndSection from "./components/EndSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Supermarket from "./components/Supermarket";
import Login from "./pages/Login";
import About from "./pages/About";
import Products from "./pages/Products";
import Store from "./pages/Store";
import Review from "./pages/Review"
import Accordion from "./pages/Accordion";
import Select from "./pages/Select";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Supermarket />
                <Combo />
                <Cards />
                <EndSection />
                <Footer />
              </>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/store" element={<Store />} />
          <Route path="/review" element={<Review/>}/>
          <Route path="/accordion" element={<Accordion/>}/>
          <Route path="/select" element={<Select/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
