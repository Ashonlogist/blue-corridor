import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';

const Home = lazy(() => import('@/pages/Home'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Explorer = lazy(() => import('@/pages/Explorer'));
const Phase0 = lazy(() => import('@/pages/Phase0'));
const Voices = lazy(() => import('@/pages/Voices'));
const Learn = lazy(() => import('@/pages/Learn'));
const Sources = lazy(() => import('@/pages/Sources'));
const Contribute = lazy(() => import('@/pages/Contribute'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  return (
    <Suspense
      fallback={<div className="container-page py-16 text-sm text-muted">Loading page…</div>}
    >
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="explorer" element={<Explorer />} />
          <Route path="phase0" element={<Phase0 />} />
          <Route path="voices" element={<Voices />} />
          <Route path="learn" element={<Learn />} />
          <Route path="sources" element={<Sources />} />
          <Route path="contribute" element={<Contribute />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
