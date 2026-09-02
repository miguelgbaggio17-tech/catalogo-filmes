import { type ChangeEvent, type FormEvent, type InputHTMLAttributes, type SelectHTMLAttributes, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { movieService } from "../services/movieService";

interface Option { id: number; name?: string; username?: string; }
const inputClass = "form-control";
const initialForm = { name: "", synopsis: "", year: "", category_id: "", link: "", user_id: "" };

export default function MoviesFormPage() {
  const navigate = useNavigate();
  const { movieId } = useParams();
  const isEditing = Boolean(movieId);
  const [form, setForm] = useState(initialForm);
  const [cover, setCover] = useState<File | null>(null);
  const [coverUrl, setCoverUrl] = useState("");
  const [categories, setCategories] = useState<Option[]>([]);
  const [users, setUsers] = useState<Option[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadForm = async () => {
      try {
        const [loadedCategories, loadedUsers] = await Promise.all([
          movieService.categories(),
          movieService.users(),
        ]);

        setCategories(loadedCategories);
        setUsers(loadedUsers);

        if (movieId) {
          const movie = await movieService.show(movieId);
          setForm({
            name: movie.name,
            synopsis: movie.synopsis,
            year: String(movie.year),
            category_id: String(movie.category_id),
            link: movie.link,
            user_id: String(movie.user_id),
          });
        }
      } catch {
        setError("Nao foi possivel carregar as opcoes do formulario.");
      }
    };

    loadForm();
  }, [movieId]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!isEditing && !cover && !coverUrl) {
      setError("Escolha uma imagem ou informe uma URL para a capa.");
      return;
    }

    setIsSending(true);
    try {
      const movie = {
        ...form,
        year: Number(form.year),
        category_id: Number(form.category_id),
        user_id: Number(form.user_id),
        cover: cover ?? (coverUrl || undefined),
      };

      if (movieId) {
        await movieService.update(movieId, movie);
      } else {
        await movieService.create(movie);
      }

      navigate("/");
    } catch (requestError) {
      const responseError = requestError as { response?: { data?: { errors?: Record<string, string[]> } } };
      const messages = Object.values(responseError.response?.data?.errors ?? {}).flat();
      setError(messages[0] ?? "Nao foi possivel cadastrar o filme.");
    } finally { setIsSending(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="movie-form">
      <div><p>{isEditing ? "Editar registro" : "Novo registro"}</p><h1>{isEditing ? "Editar filme" : "Adicionar filme"}</h1></div>
      {error && <p className="form-error">{error}</p>}
      <div className="form-grid">
        <Field label="Nome" name="name" value={form.name} onChange={handleChange} required />
        <Field label="Ano" name="year" type="number" min="1888" max={new Date().getFullYear()} value={form.year} onChange={handleChange} required />
        <Select label="Categoria" name="category_id" value={form.category_id} onChange={handleChange} options={categories.map((item) => ({ value: item.id, label: item.name ?? "" }))} required />
        <Select label="Usuario responsavel" name="user_id" value={form.user_id} onChange={handleChange} options={users.map((item) => ({ value: item.id, label: item.username ?? "" }))} required />
      </div>
      <label className="form-field">Sinopse<textarea name="synopsis" value={form.synopsis} onChange={handleChange} required rows={4} className={inputClass} /></label>
      <label className="form-field">Link do trailer<input name="link" type="url" value={form.link} onChange={handleChange} required className={inputClass} /></label>
      <div className="form-grid">
        <label className="form-field">Arquivo da capa<input type="file" accept="image/*" onChange={(event) => { setCover(event.target.files?.[0] ?? null); setCoverUrl(""); }} className={inputClass} /></label>
        <Field label="Ou URL da capa" name="coverUrl" type="url" value={coverUrl} onChange={(event) => { setCoverUrl(event.target.value); setCover(null); }} />
      </div>
      <button disabled={isSending} className="primary-button">{isSending ? "Salvando..." : isEditing ? "Salvar alteracoes" : "Cadastrar filme"}</button>
    </form>
  );
}

function Field({ label, ...props }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return <label className="form-field">{label}<input {...props} className={inputClass} /></label>;
}

function Select({ label, options, ...props }: { label: string; options: { value: number; label: string }[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return <label className="form-field">{label}<select {...props} className={inputClass}><option value="">Selecione...</option>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
}
