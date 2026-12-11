import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';

import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import CampusLife from './pages/CampusLife';
import Facilities from './pages/Facilities';
import Gallery from './pages/Gallery';
import VideoGallery from './pages/VideoGallery';
import News from './pages/News';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import ManagerMessagePage from './pages/ManagerMessagePage';
import PrincipalMessagePage from './pages/PrincipalMessagePage';
import FacultyTeamPage from './pages/FacultyTeamPage';
import NotFound from './pages/NotFound';

import CourseDetails from './pages/CourseDetails';
import PublicDisclosurePage from './pages/PublicDisclosurePage';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="flex flex-col min-h-screen bg-bsa-warmwhite text-bsa-darktext font-sans antialiased selection:bg-bsa-yellow selection:text-bsa-navy">
        <ScrollToTop />
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/course-details" element={<CourseDetails />} />
            <Route path="/courses" element={<CourseDetails />} />
            <Route path="/class-details" element={<CourseDetails />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/campus-life" element={<CampusLife />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/videos" element={<VideoGallery />} />
            <Route path="/video-gallery" element={<VideoGallery />} />
            <Route path="/news" element={<News />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/manager-message" element={<ManagerMessagePage />} />
            <Route path="/manager" element={<ManagerMessagePage />} />
            <Route path="/manager-msg" element={<ManagerMessagePage />} />
            <Route path="/principal-message" element={<PrincipalMessagePage />} />
            <Route path="/faculty-team" element={<FacultyTeamPage />} />
            <Route path="/faculty" element={<FacultyTeamPage />} />
            <Route path="/team" element={<FacultyTeamPage />} />
            <Route path="/cbse" element={<PublicDisclosurePage />} />
            <Route path="/cbse.html" element={<PublicDisclosurePage />} />
            <Route path="/public-disclosure" element={<PublicDisclosurePage />} />
            <Route path="/mandatory-disclosure" element={<PublicDisclosurePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
