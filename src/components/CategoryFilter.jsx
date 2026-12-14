import PropTypes from 'prop-types';
import { CATEGORIES } from '../utils/format.js';

/** Botones para filtrar los entrenamientos por categoría. */
export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filtrar por categoría">
      {CATEGORIES.map((category) => (
        <button
          key={category.value}
          type="button"
          className={value === category.value ? 'chip chip-active' : 'chip'}
          aria-pressed={value === category.value}
          onClick={() => onChange(category.value)}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}

CategoryFilter.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
