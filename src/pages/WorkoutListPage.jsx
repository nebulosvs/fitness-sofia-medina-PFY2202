import { useState } from 'react';
import { getWorkouts } from '../api/client.js';
import { useAsync } from '../hooks/useAsync.js';
import { usePlan } from '../context/PlanContext.jsx';
import { filterWorkouts } from '../utils/format.js';
import CategoryFilter from '../components/CategoryFilter.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import WorkoutCard from '../components/WorkoutCard.jsx';

/** Página principal: lista de entrenamientos (API REST) con búsqueda y filtro. */
export default function WorkoutListPage() {
  const { status, data, retry } = useAsync(getWorkouts, []);
  const { isInPlan } = usePlan();
  const [category, setCategory] = useState('todas');
  const [search, setSearch] = useState('');

  const visible = data ? filterWorkouts(data, { category, search }) : [];

  return (
    <section>
      <h1>Entrenamientos disponibles</h1>
      <p className="lead">Elige un entrenamiento, revisa sus ejercicios y agrégalo a tu plan.</p>

      <div className="toolbar">
        <label htmlFor="search" className="field">
          <span>Buscar entrenamiento</span>
          <input
            id="search"
            type="search"
            placeholder="Ej: yoga, fuerza, HIIT..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      {status === 'loading' && <StatusMessage type="loading" message="Cargando entrenamientos..." />}
      {status === 'error' && (
        <StatusMessage type="error" message="No se pudieron cargar los entrenamientos." onRetry={retry} />
      )}
      {status === 'success' && (
        <>
          <p className="count" aria-live="polite">
            Mostrando {visible.length} de {data.length} entrenamientos
          </p>
          {visible.length === 0 ? (
            <p className="empty">No hay entrenamientos que coincidan con tu búsqueda.</p>
          ) : (
            <div className="grid">
              {visible.map((workout) => (
                <WorkoutCard key={workout.id} workout={workout} inPlan={isInPlan(workout.id)} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
