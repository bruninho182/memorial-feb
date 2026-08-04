import { readFileSync, writeFileSync } from 'fs';

// Lê o arquivo com os dados reais
const dadosReais = JSON.parse(readFileSync('src/data/soldiers-real.json', 'utf-8'));

// Ativa a publicação para todos (is_published = true)
const dadosPublicados = dadosReais.map(soldado => ({
  ...soldado,
  is_published: true
}));

// Substitui o arquivo soldiers.json (usado pelo site)
writeFileSync('src/data/soldiers.json', JSON.stringify(dadosPublicados, null, 2));

console.log(`✅ Pronto! ${dadosPublicados.length} pracinhas reais foram adicionados ao site.`);
console.log('📌 Os dados fictícios foram removidos e substituídos.');