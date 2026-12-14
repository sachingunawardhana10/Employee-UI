
import './App.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import AddEmployeeComponent from './components/AddEmployeeComponent';
import Footer from './components/Footer';

const AnotherComponent: React.FC = () => {
  return (
    <h3 className="text-primary text-center">
      Welcome to the Employees Portal
    </h3>
  );
};

function App() {
  return (
    <div>
      <Header />

      <Router>
        <Routes>
          <Route path="/" element={<ListEmployeeComponent />} />
          <Route path="/employees" element={<AnotherComponent />} />
          <Route path="/add-employee" element={<AddEmployeeComponent />} />
          <Route path="/update-employee/:id" element={<AddEmployeeComponent />} />
        </Routes>
      </Router>

      <Footer />
    </div>
  );
}

export default App;