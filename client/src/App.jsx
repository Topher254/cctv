import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { Footer, Nav, WhatsAppButton } from "./components/Chrome.jsx";
import Home from "./pages/Home.jsx";
import Solutions from "./pages/Solutions.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import Quote from "./pages/Quote.jsx";
import About from "./pages/About.jsx";
import Admin from "./pages/Admin.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap">
        <h1 className="display">Page not found</h1>
        <p className="lede">That address does not exist. Try the home page or go straight to your quote.</p>
        <p><Link to="/quote" className="btn btn-amber btn-big">Get a quote</Link></p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route
          path="*"
          element={
            <>
              <a href="#main" className="skip">Skip to content</a>
              <Nav />
              <main id="main">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/solutions" element={<Solutions />} />
                  <Route path="/how-it-works" element={<HowItWorks />} />
                  <Route path="/quote" element={<Quote />} />
                  <Route path="/about" element={<About />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
              <WhatsAppButton />
            </>
          }
        />
      </Routes>
    </>
  );
}
