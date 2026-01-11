import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './Pages/Landing';
import Leo from './Pages/Leo';
import Linnea from './Pages/Linnea';
import Mamma from './Pages/Mamma';
import Pappa from './Pages/Pappa';
import Header from './Components/Header';

export default function App() {

  return (
      <div>
        <BrowserRouter>
          <Routes>
            <Route index element={<Landing />} />
            <Route path="/leo" element={<Leo />} />
            <Route path="/linnea" element={<Linnea />} />
            <Route path="/mamma" element={<Mamma />} />
            <Route path="/pappa" element={<Pappa />} />
          </Routes>
        </BrowserRouter>
      </div>
  )
}


