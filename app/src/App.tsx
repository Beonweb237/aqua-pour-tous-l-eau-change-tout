import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotreImpact from './pages/NotreImpact';
import Campagnes from './pages/Campagnes';
import APropos from './pages/APropos';
import FaireUnDon from './pages/FaireUnDon';
import Contact from './pages/Contact';
import Newsletter from './pages/Newsletter';
import ProgrammeDetail from './pages/ProgrammeDetail';

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notre-impact" element={<NotreImpact />} />
          <Route path="/campagnes" element={<Campagnes />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/faire-un-don" element={<FaireUnDon />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/programmes/:slug" element={<ProgrammeDetail />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
