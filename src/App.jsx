import { Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import NavBar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import HomePage from "./pages/HomePage";
import ViewPostPage from "./pages/ViewPostPage";
import NotFoundPage from "./pages/NotFoundPage";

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
      <Toaster position="bottom-right" closeButton />
    </div>
  );
}

export default App;
