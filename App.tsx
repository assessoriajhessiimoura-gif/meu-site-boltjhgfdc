import { Instagram } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Maintenance from './components/Maintenance';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-stone-50 to-purple-50">
      <a
        href="https://www.instagram.com/bianca.cilioss?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
        target="_blank"
        rel="noopener noreferrer"
        className="fixed top-6 right-6 z-50 bg-gradient-to-br from-purple-100 to-purple-200 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
      >
        <Instagram className="w-5 h-5 text-purple-600 group-hover:text-purple-700" />
      </a>

      <Header />
      <Hero />
      <Services />
      <Maintenance />
      <BookingForm />
      <Footer />
    </div>
  );
}

export default App;
