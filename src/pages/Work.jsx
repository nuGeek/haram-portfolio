import { Navigate } from 'react-router-dom';

/** Legacy route — send recruiters to the landing track gateway. */
export default function Work() {
  return <Navigate to="/#work" replace />;
}
