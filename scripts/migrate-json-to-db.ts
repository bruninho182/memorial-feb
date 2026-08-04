import { supabase } from '../src/lib/supabase';
import soldiers from '../src/data/soldiers.json';

async function migrateSoldiers() {
  for (const soldier of soldiers) {
    await supabase.from('soldiers').insert({
      full_name: soldier.nome,
      slug: soldier.slug,
      rank: soldier.patente,
      birth_city: soldier.cidade,
      birth_state: soldier.estado,
      biography: soldier.biografia,
      status: soldier.status,
      // outros campos...
      is_published: true, // ou false, dependendo
      content_status: 'published',
    });
  }
  console.log('Migração concluída');
}
migrateSoldiers();