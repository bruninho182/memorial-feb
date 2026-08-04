import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { api } from '../../lib/api';

export default function DocumentForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [form, setForm] = useState({
    title: '',
    slug: '',
    document_type: '',
    date: '',
    location_id: '',
    author: '',
    description: '',
    transcription: '',
    archive: '',
    rights: '',
    is_published: false,
    file_url: '',
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isEditing) {
      api.getById('documents', id!).then(data => setForm(data)).catch(() => setErrorMsg('Erro ao carregar documento.'));
    }
  }, [id, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
    const payload = { ...form, slug: form.slug || form.title.toLowerCase().replace(/\s+/g, '-') };
    try {
      if (isEditing) {
        await api.update('documents', id!, payload);
      } else {
        await api.create('documents', payload);
      }
      navigate('/admin/documents');
    } catch (err: any) {
      setErrorMsg('Erro ao salvar: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/admin/documents')} className="text-militar-600 hover:text-dourado-600"><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="text-2xl font-bold text-militar-800">{isEditing ? 'Editar Documento' : 'Novo Documento'}</h1>
      </div>
      {errorMsg && <div className="bg-red-50 border border-red-300 text-red-700 p-4 rounded-lg mb-6">{errorMsg}</div>}
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4 max-w-2xl">
        <div>
          <label className="block text-sm font-medium mb-1">URL do arquivo</label>
          <input name="file_url" value={form.file_url} onChange={handleChange} className="w-full p-2 border rounded" placeholder="https://..." />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm mb-1">Título *</label><input name="title" value={form.title} onChange={handleChange} required className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Slug</label><input name="slug" value={form.slug} onChange={handleChange} className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Tipo</label><input name="document_type" value={form.document_type} onChange={handleChange} className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Data</label><input name="date" type="date" value={form.date} onChange={handleChange} className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Local (ID)</label><input name="location_id" value={form.location_id} onChange={handleChange} className="w-full p-2 border rounded" /></div>
          <div><label className="block text-sm mb-1">Autor</label><input name="author" value={form.author} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        </div>
        <div><label className="block text-sm mb-1">Descrição</label><textarea name="description" value={form.description} onChange={handleChange} rows={2} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm mb-1">Transcrição</label><textarea name="transcription" value={form.transcription} onChange={handleChange} rows={5} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm mb-1">Arquivo/Origem</label><input name="archive" value={form.archive} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        <div><label className="block text-sm mb-1">Direitos</label><input name="rights" value={form.rights} onChange={handleChange} className="w-full p-2 border rounded" /></div>
        <div className="flex items-center gap-2"><input type="checkbox" name="is_published" checked={form.is_published} onChange={handleChange} id="pub" /><label htmlFor="pub" className="text-sm">Publicado</label></div>
        <button type="submit" disabled={loading} className="botao-dourado flex items-center gap-2"><Save className="w-4 h-4" /> {loading ? 'Salvando...' : 'Salvar'}</button>
      </form>
    </div>
  );
}