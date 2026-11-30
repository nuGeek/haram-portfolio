import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import HomeLayout from './layouts/HomeLayout';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Themes from './pages/Themes';
import TippsCaseStudy from './pages/TippsCaseStudy';
import TippsWebDevCaseStudy from './pages/TippsWebDevCaseStudy';
import ChurchCaseStudy from './pages/ChurchCaseStudy';
import OuhhCaseStudy from './pages/OuhhCaseStudy';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<HomeLayout />}>
            <Route index element={<Home />} />
          </Route>
          <Route element={<MainLayout />}>
            <Route path="ux-ui" element={<Navigate to="/#work" replace />} />
            <Route path="ux-ui/tipps-overhaul" element={<TippsCaseStudy />} />
            <Route path="ux-ui/local-church" element={<ChurchCaseStudy />} />
            <Route path="ux-ui/ouhh-dats-nice" element={<OuhhCaseStudy />} />
            <Route path="ux-ui/emotion-diary" element={<Navigate to="/#work" replace />} />
            <Route path="web-dev" element={<Navigate to="/#work" replace />} />
            <Route path="web-dev/tipps-implementation" element={<TippsWebDevCaseStudy />} />
            <Route path="about" element={<About />} />
            <Route path="work" element={<Navigate to="/#work" replace />} />
            <Route path="contact" element={<Contact />} />
          </Route>
          <Route path="themes" element={<Themes />} />
        </Routes>
        <BackToTop />
      </BrowserRouter>
    </ThemeProvider>
  );
}
