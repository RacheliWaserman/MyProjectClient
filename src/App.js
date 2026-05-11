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


function App() {
  
  return(
    <div> 
      <Routes>
        <Route path="" element={<Projects />} />
        {/* <Route path="/appartments" element={<Appartments />} />  */}
        <Route path="/appartments/:projectId" element={<Appartments />} />
        <Route path="/details" element={<DetailsForManager />} />
        <Route path="/navManager" element={<NavManager />} />
        <Route path="/managerReports" element={<ManagerReports/>} />
        {/* <Route path="/manage" element={<Manage/>} /> */}
        <Route path="/about" element={<About/>} />
      </Routes>

      <AdsPopup />

  <Bot></Bot>

    </div>
  ); 
}
export default App;
