import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';

// Les autres pages sont chargées à la demande pour alléger la première visite.
const Applications = lazy(() => import('./pages/Applications'));
const Projects = lazy(() => import('./pages/Projects'));
const About = lazy(() => import('./pages/About'));
const Journey = lazy(() => import('./pages/Journey'));
const Realisations = lazy(() => import('./pages/Realisations'));
const Contact = lazy(() => import('./pages/Contact'));
const AiGovernance = lazy(() => import('./pages/AiGovernance'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Layout>
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/applications" element={<Applications />} />
              <Route path="/projets" element={<Projects />} />
              <Route path="/realisations" element={<Realisations />} />
              <Route path="/about" element={<About />} />
              <Route path="/parcours" element={<Journey />} />
              <Route path="/ai-governance" element={<AiGovernance />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </MotionConfig>
  );
}

export default App;
