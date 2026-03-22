import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from '@/context/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { Home, About, Programs, Impact, Volunteering, Allies, Sponsors, News, Calendar, Contact } from '@/pages';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          {/* English Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="programs" element={<Programs />} />
            <Route path="programs/:programId" element={<Programs />} />
            <Route path="impact" element={<Impact />} />
            <Route path="volunteering" element={<Volunteering />} />
            <Route path="volunteering/:programId" element={<Volunteering />} />
            <Route path="allies" element={<Allies />} />
            <Route path="sponsors" element={<Sponsors />} />
            <Route path="news" element={<News />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          {/* Spanish Routes */}
          <Route path="/es" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="nosotros" element={<About />} />
            <Route path="programas" element={<Programs />} />
            <Route path="programas/:programId" element={<Programs />} />
            <Route path="impacto" element={<Impact />} />
            <Route path="voluntariado" element={<Volunteering />} />
            <Route path="voluntariado/:programId" element={<Volunteering />} />
            <Route path="aliados" element={<Allies />} />
            <Route path="patrocinadores" element={<Sponsors />} />
            <Route path="noticias" element={<News />} />
            <Route path="calendario" element={<Calendar />} />
            <Route path="contacto" element={<Contact />} />
          </Route>

          {/* Redirect unknown routes to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
