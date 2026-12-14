import { NavLink } from 'react-router-dom';
import { usePlan } from '../context/PlanContext.jsx';

/** Encabezado con la navegación principal y el saludo al usuario registrado. */
export default function Header() {
  const { plan, profile } = usePlan();
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="brand" end>
          <span aria-hidden="true">🏋️</span> FitTrack
        </NavLink>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end className={linkClass}>
            Entrenamientos
          </NavLink>
          <NavLink to="/mi-plan" className={linkClass}>
            Mi plan <span className="pill" data-testid="plan-count">{plan.length}</span>
          </NavLink>
          <NavLink to="/perfil" className={linkClass}>
            {profile ? 'Mi perfil' : 'Registrarme'}
          </NavLink>
        </nav>
      </div>
      {profile && <p className="greeting">Hola, {profile.name}. ¡Vamos por tu meta de hoy!</p>}
    </header>
  );
}
