import PropTypes from 'prop-types';

/** Tabla con los ejercicios de un entrenamiento (series, repeticiones y descanso). */
export default function ExerciseTable({ exercises }) {
  return (
    <table className="table">
      <caption>Ejercicios</caption>
      <thead>
        <tr>
          <th scope="col">Ejercicio</th>
          <th scope="col">Series</th>
          <th scope="col">Repeticiones</th>
          <th scope="col">Descanso</th>
        </tr>
      </thead>
      <tbody>
        {exercises.map((exercise) => (
          <tr key={exercise.name}>
            <td>{exercise.name}</td>
            <td>{exercise.sets}</td>
            <td>{exercise.reps}</td>
            <td>{exercise.restSeconds > 0 ? `${exercise.restSeconds} s` : 'Sin descanso'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

ExerciseTable.propTypes = {
  exercises: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      sets: PropTypes.number.isRequired,
      reps: PropTypes.string.isRequired,
      restSeconds: PropTypes.number.isRequired,
    }),
  ).isRequired,
};
