import { useState } from 'react';
import './App.css';
import {
  BrowserRouter ,
  Routes,
  Route,
} from 'react-router-dom';

import Alert from './components/Alert';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About';
import Homepage from './components/Homepage';

function App() {
  const [alert, setAlert] = useState(null);
  const [mode, setMode] = useState('light');

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert('Dark mode enabled', 'success');
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode enabled', 'success');
    }
  };

  return (
    <>
      <BrowserRouter>
        <Navbar title="TextUtils" home="HomePage" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <div className="container my-3">
          <Routes>
            <Route
              path="/TextForm"
              element={<TextForm showAlert={showAlert} heading="Enter the text to analyze below" mode={mode} />}
            />
            <Route path="/about" element={<About />} />
            <Route
              path="/homepage" element={<Homepage/>}
            />
          </Routes>
        </div>
        
      </BrowserRouter>
    </>
  );
}

export default App;
