import PropTypes from 'prop-types';

/** Mensaje de carga o de error (con botón opcional para reintentar). */
export default function StatusMessage({ type, message, onRetry }) {
  if (type === 'loading') {
    return (
      <p className="status" role="status">
        <span className="spinner" aria-hidden="true" /> {message}
      </p>
    );
  }
  return (
    <div className="status status-error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}

StatusMessage.propTypes = {
  type: PropTypes.oneOf(['loading', 'error']).isRequired,
  message: PropTypes.string.isRequired,
  onRetry: PropTypes.func,
};
