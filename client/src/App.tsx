// ============================================================
// client/src/App.tsx
// Root component — sets up React Query + React Router
// QueryClientProvider must wrap all components that use hooks
// ============================================================
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Routes, Route, Navigate }          from 'react-router-dom';
import Layout        from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import TimetablePage from './pages/TimetablePage';
import StudentsPage  from './pages/StudentsPage';
import HealthPage    from './pages/HealthPage';

// Single QueryClient instance — shared across the whole app
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Retry once on failure, stale after 30 seconds
      retry:     1,
      staleTime: 30_000,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <Layout>
      <Routes>
        <Route path="/"           element={<Navigate to="/dashboard" replace />} />
        {/* SRS: Teacher Dashboard — main overview */}
        <Route path="/dashboard"  element={<DashboardPage />} />
        {/* SRS: Teacher Dashboard — editable lesson planning */}
        <Route path="/timetable"  element={<TimetablePage />} />
        {/* SRS: Teacher Dashboard — student progress monitoring */}
        <Route path="/students"   element={<StudentsPage />} />
        {/* SRS: Digital Emergency Data (Section 1.6.1) */}
        <Route path="/health"     element={<HealthPage />} />
      </Routes>
    </Layout>
  </QueryClientProvider>
);

export default App;
