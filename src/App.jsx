import HeroSection from './components/HeroSection'; 
import NavBar from './components/NavBar';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] font-sans text-stone-800">
      <NavBar />
      <main>
        <HeroSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
