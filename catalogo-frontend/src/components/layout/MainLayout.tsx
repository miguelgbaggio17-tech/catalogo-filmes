import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface MainLayoutProps {
  children: ReactNode;
}


export default function MainLayout({
  children,
}: MainLayoutProps) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <a
            href="#topo"
            className="site-logo"
          >
            Cine<span>Catálogo</span>
          </a>
          <Link to="/formulario-de-filmes" className="simple-link">
            Adicionar filme
          </Link>
        </div>
      </header>

      <main id="topo" className="site-content">
        <div>{children}</div>
      </main>
    </div>
  );
}
