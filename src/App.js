import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProfessionalCalculator from './pages/ProfessionalCalculator';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<ProfessionalCalculator />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
