import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import WorkoutListPage from './pages/WorkoutListPage.jsx';
import WorkoutDetailPage from './pages/WorkoutDetailPage.jsx';
import MyPlanPage from './pages/MyPlanPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

/** Rutas de la aplicación. El Router y el PlanProvider se montan en main.jsx (y en las pruebas). */
export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<WorkoutListPage />} />
          <Route path="/entrenamientos/:id" element={<WorkoutDetailPage />} />
          <Route path="/mi-plan" element={<MyPlanPage />} />
          <Route path="/perfil" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="footer">FitTrack · Desarrollo Frontend II (PFY2202)</footer>
    </>
  );
}
