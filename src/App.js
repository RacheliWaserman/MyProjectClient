import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Projects from './features/projects/Projects';
import Appartments from './features/projects/Appartments';
import DetailsForManager from './features/projects/DetailsForManager';
import NavManager from './features/projects/NavManager';
import ManagerReports from './features/projects/ManagerReports';
import Manage from './features/projects/Manage';
import About from './features/projects/About';
import AdsPopup from './features/projects/AdsPopup';
import { Bot } from './features/projects/Bot';
import Calendar from './features/projects/Calendar';
import LeadAppartments from './features/projects/LeadAppartments';
import LuxuryLanding from './features/projects/LuxuryLanding';

function App() {

  return (
    <div>
      <Routes>
        <Route path="/projects" element={<Projects />} />
        <Route path="/appartments/:projectId" element={<Appartments />} />
        <Route path="/details" element={<DetailsForManager />} />
        <Route path="/navManager" element={<NavManager />} />
        <Route path="/managerReports" element={<ManagerReports />} />
        <Route path="/about" element={<About />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/lead-history" element={<LeadAppartments />}/>
        <Route path="" element={<LuxuryLanding />}/>
      </Routes>

      <AdsPopup />

      <Bot></Bot>

    </div>
  );
}
export default App;
