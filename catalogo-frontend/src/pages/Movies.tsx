import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { movieService } from "../services/movieService";
import CatalogCard from "../components/ui/CatalogCard";

interface Category {
  id: number;
  name: string;
}

interface Movie {
  id: number | string;
  name: string;
  synopsis: string;
  year: number;
  category: string;
  categoryId: number;
  addedBy: string;
  coverImage: string;
  trailerUrl: string;
}

interface ApiMovie {
  id: number | string;
  name: string;
  synopsis: string;
  year: number;
  category?: {
    id: number;
    name: string;
  };
  user?: {
    username: string;
  };
  cover: string;
  link: string;
}


function mapMovie(raw: ApiMovie): Movie {
  return {
    id: raw.id,
    name: raw.name,
    synopsis: raw.synopsis,
    year: raw.year,
    category: raw.category?.name ?? "Sem categoria",
    categoryId: raw.category?.id ?? 0,
    addedBy: raw.user?.username ?? "Usuario desconhecido",
    coverImage: raw.cover,
    trailerUrl: raw.link,
  };
}

const Movies = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [yearFilter, setYearFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        const response = await movieService.index();
        setMovies(response.map(mapMovie));
        setCategories(await movieService.categories());
      } catch (error) {
        console.error("Erro ao buscar filmes", error);
        setError("Nao foi possivel carregar o catalogo.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const filteredMovies = useMemo(() => movies.filter((movie) => {
    const matchesYear = !yearFilter || String(movie.year) === yearFilter;
    const matchesCategory = !categoryFilter || String(movie.categoryId) === categoryFilter;
    return matchesYear && matchesCategory;
  }), [movies, yearFilter, categoryFilter]);

  const years = [...new Set(movies.map((movie) => movie.year))].sort((a, b) => b - a);

  const handleDelete = async (movie: Movie) => {
    if (!window.confirm("Excluir " + movie.name + "?")) {
      return;
    }

    try {
      await movieService.remove(movie.id);
      setMovies((currentMovies) => currentMovies.filter((currentMovie) => currentMovie.id !== movie.id));
    } catch {
      setError("Nao foi possivel excluir o filme.");
    }
  };

  if (isLoading) {
    return (
      <div className="notice">
        <p>Carregando...</p>
      </div>
    );
  }

  if (error) {
    return <p className="notice">{error}</p>;
  }

  if (movies.length === 0) {
    return (
      <div className="notice">
        <p>Nenhum filme ainda</p>
        <p>
        Adicione filmes para aparecer aqui
        </p>
      </div>
    );
  }

  return (
    <div className="movies-layout">
      <aside className="filters">
        <label>
          Ano
          <select value={yearFilter} onChange={(event) => setYearFilter(event.target.value)}>
            <option value="">Todos os anos</option>
            {years.map((year) => <option key={year} value={year}>{year}</option>)}
          </select>
        </label>
        <label>
          Categoria
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            <option value="">Todas as categorias</option>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
        </label>
        <span>{filteredMovies.length} filme(s)</span>
      </aside>
      {filteredMovies.length === 0 ? (
        <p className="notice">Nenhum filme encontrado com esses filtros.</p>
      ) : (
        <div className="gallery">
          {filteredMovies.map((movie) => (
        <CatalogCard
          key={movie.id}
          name={movie.name}
          synopsis={movie.synopsis}
          year={movie.year}
          category={movie.category}
          addedBy={movie.addedBy}
          coverImage={movie.coverImage}
          trailerUrl={movie.trailerUrl}
          onEdit={() => navigate("/filmes/" + movie.id + "/editar")}
          onDelete={() => handleDelete(movie)}
        />
          ))}
        </div>
      )}
    </div>
  );
};

export default Movies;
