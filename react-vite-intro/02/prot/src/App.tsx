import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Play from './pages/Play';
import TetraChannel from './pages/TetraChannel';
import About from './pages/About';
import Auth from './pages/Auth';
import './styles/globals.scss';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Play />} />
          <Route path="play" element={<Play />} />
          <Route path="tetra-channel" element={<TetraChannel />} />
          <Route path="about" element={<About />} />
          <Route path="auth" element={<Auth />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;