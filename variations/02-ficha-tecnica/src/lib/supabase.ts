/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';
import type { ContainerStyle, Product } from '../types/product';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SupabaseProdutoRow {
  codigo: number;
  marca: string | null;
  descricao_original: string | null;
  descricao_limpa: string | null;
  tipo_item: string | null;
  status: string | null;
  imagem_url: string | null;
  url_pagina: string | null;
}

// Live rows are classified by keyword; map them onto the 15 catalog families.
function inferCategory(desc: string): { id: string; name: string; style: ContainerStyle } {
  const d = desc.toUpperCase();
  if (d.includes('MOTO') || d.includes('4T') || d.includes('2T')) {
    return { id: 'oleos-para-motos', name: 'Óleos para Motos', style: 'oil-bottle-1l' };
  }
  if (d.includes('FILT') || d.includes('TECFIL') || d.includes('WEGA') || d.includes('MANN') || d.includes('PALHETA')) {
    return { id: 'pecas-de-substituicao', name: 'Peças de Substituição', style: 'filter-box' };
  }
  if (d.includes('GRAXA')) {
    return { id: 'massas-consistentes-e-graxas', name: 'Massas Consistentes e Graxas', style: 'grease-pot' };
  }
  if (d.includes('ADITIVO') || d.includes('RADIADOR') || d.includes('ARREF')) {
    return { id: 'sistema-de-arrefecimento', name: 'Sistema de Arrefecimento', style: 'coolant-bottle' };
  }
  if (d.includes('SPRAY') || d.includes('TINTA') || d.includes('LIXA') || d.includes('FITA') || d.includes('SILICONE')) {
    return { id: 'estetica-automotiva-e-limpeza', name: 'Estética Automotiva e Limpeza', style: 'spray-aerosol' };
  }
  if (d.includes('20 LITRO') || d.includes('200 LITRO') || d.includes('205 LITRO') || d.includes('20 LTS')) {
    return { id: 'oleos-pesados-e-engrenagens', name: 'Óleos para Pesados e Engrenagens', style: 'heavy-bucket-20l' };
  }
  return { id: 'oleos-para-carros', name: 'Óleos para Carros', style: 'oil-bottle-1l' };
}

// Live rows carry no structured spec, so read the viscosity off the description.
function extractViscosity(name: string): string[] {
  const match = name.toUpperCase().match(/\b(\d{1,2}W-?\d{2})\b|\bSAE\s?(\d{1,2})\b/);
  if (!match) return [];
  const raw = (match[1] || `SAE ${match[2]}`).replace(/^SAE\s?/, '');
  return [raw.replace(/^(\d{1,2}W)(\d{2})$/, '$1-$2')];
}

function extractPackaging(name: string): string | undefined {
  const match = name.toUpperCase().match(/\b(\d+(?:[.,]\d+)?)\s*(LITROS?|LTS?|L|ML|KG|G)\b/);
  if (!match) return undefined;
  const unit = /^(LITROS?|LTS?|L)$/.test(match[2]) ? 'L' : match[2];
  return `${match[1].replace(',', '.')} ${unit}`;
}

export function mapSupabaseRowToProduct(row: SupabaseProdutoRow): Product {
  const name = (row.descricao_limpa || row.descricao_original || `Produto ${row.codigo}`).trim();
  const brand = (row.marca || 'CEDEP').trim();
  const cat = inferCategory(`${brand} ${name}`);
  const viscosity = extractViscosity(name);

  return {
    id: `cedep-${row.codigo}`,
    code: String(row.codigo),
    name,
    brand,
    categoryId: cat.id,
    categoryName: cat.name,
    productType: row.tipo_item === 'industrial' ? 'Linha Industrial' : 'Varejo Automotivo',
    description: row.descricao_original || name,
    specifications: [],
    viscosities: viscosity,
    variations: [{ id: `cedep-${row.codigo}-padrao`, label: viscosity[0] || 'Padrão' }],
    packaging: extractPackaging(name) || (row.tipo_item === 'industrial' ? 'Embalagem Industrial' : 'Unidade'),
    application: 'Linha Automotiva',
    containerStyle: cat.style,
    image: row.imagem_url || undefined,
    availabilityStatus: 'sob_consulta',
  };
}

export async function fetchProdutosSupabase(): Promise<Product[]> {
  const allRows: SupabaseProdutoRow[] = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await supabase
      .from('produtos')
      .select('codigo, marca, descricao_original, descricao_limpa, tipo_item, status, imagem_url, url_pagina')
      .order('codigo', { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) throw error;
    if (!data || data.length === 0) break;

    allRows.push(...(data as SupabaseProdutoRow[]));
    if (data.length < pageSize) break;
    from += pageSize;
  }

  return allRows.map(mapSupabaseRowToProduct);
}
