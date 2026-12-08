import HeroSection from './components/HeroSection'; 
import NavBar from './components/NavBar';
import ArticleSection from './components/ArticleSection';
import Footer from './components/Footer';

function App() {
  return (
    // โครงหน้าเว็บทั้งหน้า
    <div className="min-h-screen bg-[#F9F8F6] font-sans text-stone-800">
      <NavBar />
      <main>
        <HeroSection />
        <ArticleSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
