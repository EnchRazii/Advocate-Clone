import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection';
import PracticeArea from './components/PracticeArea';
import './App.css'
import './index.css'
import AboutSection from './components/AboutSection';
import FreeConsultation from './components/FreeConsultation';
import RecentCaseStudies from './components/RecentCaseStudies';
import WordsClients from './components/WordsClients';
import TeamSection from './components/TeamSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import ContactUsPage from './components/ContactUsPage';
import CaseDetailsPAge from './components/CaseDetailsPAge';
import BlogPage from './components/BlogPage';
import SigIn from './components/SigIn';
import SignUpForm from './components/SignUpForm';
import AuthPage from './components/AuthPage';
import TalkToLawyer from './components/TalkToLawyer';
import AskLawyerSection from './components/AskLawyerSection';
import LegalNeedsSection from './components/LegalNeedsSection';
import OurService from './components/OurService';
import DowaryCaseLaw from './components/DowaryCaseLaw';
import TrafficChallanSection from './components/TrafficChallanSection';
// Home Page Component
const HomePage = () => {
  return (
    <>
      <HeroSection />
      <PracticeArea />
      <AboutSection />
      <FreeConsultation />
      <RecentCaseStudies />
      <WordsClients />
      <TeamSection />
      <CallToAction />
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Login page without navbar and footer */}
          <Route path="/sigin" element={<SigIn/>} />
          <Route path="/signup" element={<SignUpForm />} />
          {/* Remove duplicate or incorrect route for TalkToLawyer */}
          {/* <Route path="/signup" element={<AuthPage />} /> */}

          {/* All other pages with navbar and footer */}
          <Route path="/*" element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/contact" element={<ContactUsPage />} />
                <Route path="/case" element={<CaseDetailsPAge />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/TalkToLawyer" element={<TalkToLawyer />} />
                <Route path="/ask-lawyer" element={<AskLawyerSection />} />
                
                <Route path="/about-page" element={<LegalNeedsSection />} />
                <Route path="/ourservices" element={<OurService />} />
                <Route path="/dowarycaselaw" element={<DowaryCaseLaw />} />
                <Route path="/trafficchallan" element={<TrafficChallanSection />} />
                <Route path="/challan" element={<TrafficChallanSection />} />

              </Routes>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  )
}


export default App;

 