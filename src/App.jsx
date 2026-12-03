import HeroSection from './components/HeroSection'; 
import NavBar from './components/NavBar';

function App() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] font-sans text-stone-800">
      <NavBar />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}

export default App;
