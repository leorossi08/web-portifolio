import { useEffect } from "react";
import { Link } from "react-router-dom";

export const NotFound = () => {
  useEffect(() => {
    document.title = "404 | Leonardo Rossi";
  }, []);

  return (
    <main className="page-shell section-container">
      <h1>404</h1>
      <p>Página não encontrada / Page not found.</p>
      <Link to="/" className="cosmic-button">
        Voltar ao início
      </Link>
    </main>
  );
};
