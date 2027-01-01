import BannerMain from './banner/banner';
import Commissions from './Comms/commissions';
import Home from './home/home';
import Interests from './Interests/insterests';
import { useTranslation } from 'react-i18next';

import './App.css';


import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const { t } = useTranslation('home');

  

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      
      <div className="bg">
        <div className="pat" aria-hidden="true" />
        <div className='max-w-209 mx-auto'>

          <BannerMain />
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/commissions" element={<Commissions />} />
            <Route path="/interests" element={<Interests />} />
          </Routes>

          
          <div className='flex flex-row-reverse text-lg text-amber-50 font-serif font-bold mt-2 justify-between items-center'>
                <span className='bg-black p-1'>{t('updated')}</span>
          </div>
        </div>

      </div>
      
  </BrowserRouter>
  );
}

export default App;