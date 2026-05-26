import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Projects from './features/Pages/Projects/Projects';
import DetailsForManager from './features/Pages/DetailsForManager/DetailsForManager';
import NavManager from './features/Pages/NavManager/NavManager';
import About from './features/Pages/About/About';
import Calendar from './features/Pages/Calendar/Calendar';
import ManagerReports from './features/Pages/ManagerReports/ManagerReports';
import LeadAppartments from './features/Pages/LeadAppartments/LeadAppartments';
import LuxuryLanding from './features/Pages/LuxuryLanding/LuxuryLanding';
import Appartments from './features/Pages/Appartments/Appartments';
import AdsPopup from './features/Pages/AdsPopup/AdsPopup';
// import Bot from './features/Pages/Bot/Bot';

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

      {/* <Bot></Bot> */}

    </div>
  );
}
export default App;
