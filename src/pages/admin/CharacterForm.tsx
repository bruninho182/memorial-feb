import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { api } from '../../lib/api';

export default function CharacterForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [form, setForm] = useState({
    full_name: '',
    slug: '',
    rank: '',
    role: '',
    category: '',
    biography: '',
    birth_date: '',
    death_date: '',
    is_published: false,
    photo_url: '',
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isEditing) {
      api.getById('characters', id!).then(data => setForm(data)).catch(() => setErrorMsg('Erro ao carregar personagem.'));
    }
  }, [id, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    const payload = { ...form, slug: form.slug || form.full_name.toLowerCase().replace(/\s+/g, '-') };
    try {
      if (isEditing) {
        await api.update('characters', id!, payload);
      } else {
        await api.create('characters', payload);
      }
      navigate('/admin/characters');
    } catch (err: any) {
      setErrorMsg('Erro ao salvar: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/admin/characters')} className="text-militar-600 hover:text-dourado-600"><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="text-2xl font-bold text-militar-800">{isEditing ? 'Editar Personagem' : 'Novo Personagem'}</h1>
      </div>
      {errorMsg && <div className="bg-red-50 border border-red-300 text-red-700 p-4 rounded-lg mb-6">{errorMsg}</div>}
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4 max-w-2xl">
        <div>
          <label className="block text-sm font-medium mb-1">URL da foto</label>
          <input name="photo_url" value={form.photo_url} onChange={handleChange} className="w-full p-2 border rounded" placeholder="https://..." />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm mb-1">Nome completo *</label><input name="full_name" value={form.full_name} onChange={handleChange} required className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Slug</label><input name="slug" value={form.slug} onChange={handleChange} className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Patente</label><input name="rank" value={form.rank} onChange={handleChange} className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Função</label><input name="role" value={form.role} onChange={handleChange} className="w-full p-2 border rounded" /></div>
          <div>
            <label className="block text-sm mb-1">Categoria</label>
            <select name="category" value={form.category} onChange={handleChange} className="w-full p-2 border rounded">
              <option value="">Selecione...</option>
              <option value="comandante">Comandante</option>
              <option value="combatente">Combatente</option>
              <option value="saude">Saúde</option>
              <option value="apoio">Apoio</option>
            </select>
          </div>
          <div><label className="block text-sm mb-1">Nascimento</label><input name="birth_date" type="date" value={form.birth_date} onChange={handleChange} className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Falecimento</label><input name="death_date" type="date" value={form.death_date} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        </div>
        <div><label className="block text-sm mb-1">Biografia</label><textarea name="biography" value={form.biography} onChange={handleChange} rows={4} className="w-full p-2 border rounded" /></div>
        <div className="flex items-center gap-2"><input type="checkbox" name="is_published" checked={form.is_published} onChange={handleChange} id="pub" /><label htmlFor="pub" className="text-sm">Publicado</label></div>
        <button type="submit" disabled={loading} className="botao-dourado flex items-center gap-2"><Save className="w-4 h-4" /> {loading ? 'Salvando...' : 'Salvar'}</button>
      </form>
    </div>
  );
}