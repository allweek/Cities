import {Link} from 'react-router-dom';

export function NotFound(): JSX.Element {
  return (
    <main className="page__main">
      <div className="container">
        <h1>404 Not Found</h1>
        <Link to="/">Go to home page</Link>
      </div>
    </main>
  );
}
