import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { categoryLabel, formatDuration } from '../utils/format.js';

/** Tarjeta de un entrenamiento en la lista: título, categoría, duración y nivel. */
export default function WorkoutCard({ workout, inPlan }) {
  return (
    <article className="card" data-testid="workout-card" aria-labelledby={`workout-${workout.id}`}>
      <div className="card-top">
        <span className={`badge badge-${workout.category}`}>{categoryLabel(workout.category)}</span>
        {inPlan && <span className="badge badge-plan">En mi plan</span>}
      </div>
      <h2 id={`workout-${workout.id}`} className="card-title">
        {workout.title}
      </h2>
      <p className="card-meta">
        <span>⏱ {formatDuration(workout.durationMinutes)}</span>
        <span>Nivel: {workout.level}</span>
      </p>
      <Link className="btn btn-primary" to={`/entrenamientos/${workout.id}`}>
        Ver detalles<span className="sr-only"> de {workout.title}</span>
      </Link>
    </article>
  );
}

WorkoutCard.propTypes = {
  workout: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    durationMinutes: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
    level: PropTypes.string.isRequired,
  }).isRequired,
  inPlan: PropTypes.bool,
};
