import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import ViewPostPage from "./pages/ViewPost/ViewPostPage";
import NotFoundPage from "./components/NotFoundPage";

function App() {
  return (
    // โครงหน้าเว็บทั้งหน้า
    <div className="min-h-screen bg-[#F9F8F6] font-sans text-stone-800">
      <ScrollToTop />
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/post/:postId" element={<ViewPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
