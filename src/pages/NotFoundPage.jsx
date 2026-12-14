import { Link } from 'react-router-dom';

/** Página para rutas que no existen. */
export default function NotFoundPage() {
  return (
    <section>
      <h1>Página no encontrada</h1>
      <p className="empty">La página que buscas no existe.</p>
      <Link to="/" className="btn btn-primary">
        Ir a entrenamientos
      </Link>
    </section>
  );
}
