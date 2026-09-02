import { useState } from "react";

interface CatalogCardProps {
  name: string;
  synopsis: string;
  year: number;
  category: string;
  addedBy: string;
  coverImage: string;
  trailerUrl: string;
  onEdit: () => void;
  onDelete: () => void;
}

export default function CatalogCard({
  name,
  synopsis,
  year,
  category,
  addedBy,
  coverImage,
  trailerUrl,
  onEdit,
  onDelete,
}: CatalogCardProps) {
  const fallbackCover = "https://placehold.co/400x600/1A1820/E8B04B/png?text=" + encodeURIComponent(name);
  const [imageSource, setImageSource] = useState(coverImage || fallbackCover);

  const openTrailer = () => {
    window.open(trailerUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      aria-label={`Watch the trailer for ${name}`}
      className="catalog-card"
    >
      <img
        src={imageSource}
        alt={`Cover art for ${name}`}
        loading="lazy"
        className="cover-image"
        onError={() => setImageSource(fallbackCover)}
      />
      <div
        aria-hidden="true"
        className="catalog-card-overlay"
      >
        <div
          className="catalog-card-play"
        >
          <svg viewBox="0 0 24 24" className="catalog-card-play-icon" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
      <div
        className="catalog-card-details"
      >
        <h3>
          {name}
        </h3>
        <div className="catalog-card-meta">
          <span>{year}</span>
          <span aria-hidden="true">•</span>
          <span>{category}</span>
        </div>
        <p>
          {synopsis}
        </p>
        <p className="catalog-card-author">
          Adicionado por: {addedBy}
        </p>
        <div className="catalog-card-actions">
          <button type="button" onClick={openTrailer}>Trailer</button>
          <button type="button" onClick={onEdit}>Editar</button>
          <button type="button" onClick={onDelete}>Excluir</button>
        </div>
      </div>
      <span
        aria-hidden="true"
        className="catalog-card-topline"
      />
    </article>
  );
}
