// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext.jsx';
import Dashboard from './components/Dashboard.jsx';
import UserDetails from './components/UserDetails.jsx';
import './App.css';

function App() {
  return (
    <Router>
      <UserProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users/:id" element={<UserDetails />} />
          </Routes>
        </div>
      </UserProvider>
    </Router>
  );
}

export default App;
