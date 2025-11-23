// src/App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Menu from './Pages/Menu';
import About from './Pages/About';
import Gallery from './Pages/Gallery';
import Contact from './Pages/Contact';
import Reservations from './Pages/Reservations';
import Specials from './Pages/Specials';
import PrivateEvents from './Pages/PrivateEvents';
// import Careers from './Pages/Careers'; // Uncomment when you create this
// import GiftCards from './Pages/GiftCards'; // Uncomment when you create this
// import NotFound from './Pages/NotFound'; // Uncomment when you create this
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/specials" element={<Specials />} />
            <Route path="/private-events" element={<PrivateEvents />} />
            
            {/* Uncomment these when you create the components */}
            {/* <Route path="/careers" element={<Careers />} /> */}
            {/* <Route path="/gift-cards" element={<GiftCards />} /> */}
            
            {/* 404 Page - Create this later */}
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </main>
      </div>
      <Footer />
    </Router>
  );
}

export default App;