const BASE_URL = 'http://localhost:3001';

export const api = {
  async getAll(table: string) {
    const res = await fetch(`${BASE_URL}/${table}`);
    if (!res.ok) throw new Error(`Erro ao carregar ${table}`);
    return res.json();
  },
  async getById(table: string, id: string) {
    const res = await fetch(`${BASE_URL}/${table}/${id}`);
    if (!res.ok) throw new Error(`Erro ao carregar ${table}/${id}`);
    return res.json();
  },
  async create(table: string, data: any) {
    const res = await fetch(`${BASE_URL}/${table}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Erro ao criar em ${table}`);
    return res.json();
  },
  async update(table: string, id: string, data: any) {
    const res = await fetch(`${BASE_URL}/${table}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Erro ao atualizar ${table}/${id}`);
    return res.json();
  },
  async delete(table: string, id: string) {
    const res = await fetch(`${BASE_URL}/${table}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`Erro ao deletar ${table}/${id}`);
    return res.json();
  },
};