import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/Services';
import AboutPage from './pages/Aboutus';
import PortfolioPage from './pages/Portfolio';
import ContactPage from './pages/Contact';
import Footer from './components/Footer';

// Add more routes here as you build more pages
export default function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/"          element={<HomePage />} />
        <Route path="/services"  element={<ServicesPage />} />
        <Route path="/about"     element={<AboutPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/contact"   element={<ContactPage />} /> 
        {/* Catch-all: redirect unknown paths back to home */}
        <Route path="*"          element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}