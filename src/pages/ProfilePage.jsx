import { useState } from 'react';
import { usePlan } from '../context/PlanContext.jsx';

export const GOALS = ['Bajar de peso', 'Ganar fuerza', 'Mejorar resistencia', 'Ganar flexibilidad'];

/** Valida el formulario y devuelve un objeto con los errores por campo. */
export function validateProfile({ name, goal, weeklyGoal }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Ingresa tu nombre (mínimo 2 letras).';
  if (!GOALS.includes(goal)) errors.goal = 'Selecciona un objetivo.';
  const sessions = Number(weeklyGoal);
  if (!Number.isInteger(sessions) || sessions < 1 || sessions > 7) {
    errors.weeklyGoal = 'La meta semanal debe ser un número entre 1 y 7.';
  }
  return errors;
}

/** Registro del usuario: nombre, objetivo y meta semanal de sesiones. */
export default function ProfilePage() {
  const { profile, saveProfile } = usePlan();
  const [form, setForm] = useState({
    name: profile?.name ?? '',
    goal: profile?.goal ?? '',
    weeklyGoal: String(profile?.weeklyGoal ?? 3),
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateProfile(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    saveProfile({ name: form.name.trim(), goal: form.goal, weeklyGoal: Number(form.weeklyGoal) });
    setSaved(true);
  };

  return (
    <section>
      <h1>{profile ? 'Mi perfil' : 'Registro'}</h1>
      <p className="lead">Cuéntanos tu objetivo para seguir tu avance semana a semana.</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="field" htmlFor="name">
          <span>Nombre</span>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
        </label>
        {errors.name && (
          <p id="name-error" className="field-error">
            {errors.name}
          </p>
        )}

        <label className="field" htmlFor="goal">
          <span>Objetivo</span>
          <select
            id="goal"
            name="goal"
            value={form.goal}
            onChange={handleChange}
            aria-invalid={Boolean(errors.goal)}
            aria-describedby={errors.goal ? 'goal-error' : undefined}
          >
            <option value="">Selecciona...</option>
            {GOALS.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </label>
        {errors.goal && (
          <p id="goal-error" className="field-error">
            {errors.goal}
          </p>
        )}

        <label className="field" htmlFor="weeklyGoal">
          <span>Meta semanal (sesiones)</span>
          <input
            id="weeklyGoal"
            name="weeklyGoal"
            type="number"
            min="1"
            max="7"
            value={form.weeklyGoal}
            onChange={handleChange}
            aria-invalid={Boolean(errors.weeklyGoal)}
            aria-describedby={errors.weeklyGoal ? 'weeklyGoal-error' : undefined}
          />
        </label>
        {errors.weeklyGoal && (
          <p id="weeklyGoal-error" className="field-error">
            {errors.weeklyGoal}
          </p>
        )}

        <button type="submit" className="btn btn-primary">
          Guardar perfil
        </button>
        {saved && (
          <p className="success" role="status">
            ¡Perfil guardado!
          </p>
        )}
      </form>
    </section>
  );
}
