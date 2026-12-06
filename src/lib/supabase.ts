/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';
import type { ContainerStyle, Product } from '../types/product';
import { CATEGORY_MAP } from '../data/categories';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

// Guard against missing or invalid Vite env vars in deployed builds so the app falls back to static PRODUCTS instead of crashing blank.
function createSafeSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  try {
    return createClient(supabaseUrl, supabaseAnonKey);
  } catch (err) {
    console.warn('Supabase inválido; usando catálogo local:', err);
    return null;
  }
}

export const supabase = createSafeSupabaseClient();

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

const CATEGORY_RULES: { id: string; style: ContainerStyle; match: (d: string, tipo?: string | null) => boolean }[] = [
  {
    id: 'kits-de-revisao',
    style: 'service-kit',
    match: (d) =>
      /\bKIT\b/.test(d) &&
      !/(RESPIRADOR|MASCARA)/.test(d) &&
      /(FILTRO|COMBUST|LUBRIFICANTE|REVIS|RCK-|REK-|COPO|TECOVEL|LIMPA\s?TELA)/.test(d),
  },
  {
    id: 'pecas-de-substituicao',
    style: 'filter-box',
    match: (d) =>
      /(FILT|TECFIL|WEGA|MANN|DONALDSON|FRAM|RACOR|PARKER|MAHLE|HENGST|PALHETA|TACOGRAFO|VDO|\bPSA\s?\d|\bPSL\s?\d|\bPSC\s?\d|\bARL\s?\d|\bARS\s?\d|\bWO\s?\d|\bWUNI\b|\bJFO\b|\bJFA\b|\bJFC\b|\bFAP\b)/.test(d) &&
      !/\bRESPIRADOR\b/.test(d),
  },
  {
    id: 'ferramentas-e-equipamentos',
    style: 'workshop-tool',
    match: (d) =>
      /(LIXA|RESPIRADOR|MASCARA|LUVA|OCULOS|BOZZA|BOMBA\s?(MANUAL|OLEO|GRAXA|K-)|ENGRAXADEIRA|SOLDA|PISTOLA|FUNIL|SACA\s?FILTRO|DISCO\s?(DE\s?CORTE|FLAP|LIXA)|APLICADOR|PROTETOR\s?AURIC|ABAFADOR|AVENTAL)/.test(d),
  },
  {
    id: 'colas-e-selantes',
    style: 'sealant-tube',
    match: (d) =>
      /(COLA\b|SELANTE|ADESIVO|TRAVA\s?ROSCA|VEDA\b|JUNTA|FITA\s?(DUPLA|ISOLANTE|CREPE|REFLET|SILVER|3M|AUTOFUS)|ESPUMA\s?PU|LOCTITE|TEKBOND|TEK\s?BOND|ORBI\s?VED|SCOTCH\s?BOND|SILICONE\s?(ALTA|PRETO|CINZA|VERMELHO|NEUTRO|ACETICO))/.test(d),
  },
  {
    id: 'ambientadores-e-perfumes',
    style: 'air-freshener',
    match: (d) =>
      /(AMBIENTADOR|ODORIZ|AROMATIZ|PERFUME|CHEIRINHO|LITTLE\s?TREES|CLIMATIZADOR|HIGIENIZADOR\s?DE\s?AR|AR\s?CONDICIONADO|LIMPA\s?AR)/.test(d) &&
      !/SILICONE/.test(d),
  },
  {
    id: 'quimicos-base-e-tintas',
    style: 'chemical-carboy',
    match: (d) =>
      /(ARLA\s?32|DOT\s?[345]|FLUIDO\s?(DE\s?|PARA\s?)?FREIO|TINTA|VERNIZ|PRIMER|THINNER|SOLVENTE|QUEROSENE|AGUARRAS|BATERIA|SOLUCAO\s?(LIMP|PARA\s?BATERIA)|ANTICORROSIV)/.test(d),
  },
  {
    id: 'sistema-de-arrefecimento',
    style: 'coolant-bottle',
    match: (d) =>
      /(RADIADOR|ARREF|PARAFLU|COOLANT|ETILENOGLICOL|AGUA\s?DESMINERAL|BI-?DESMINERAL|RAD\s?(CLEAN|COOL)|XLC\b)/.test(d),
  },
  {
    id: 'aditivos-motor-e-combustivel',
    style: 'additive-bottle',
    match: (d) =>
      /(MILITEC|BARDAHL|STP\b|OCTANE|INJECAO|BICO|DPF\b|CONDICIONADOR\s?DE\s?META|ADITIVO\s?(COMBUST|MOTOR|FLEX|DIESEL|OLEO|GASOLINA)|CLEAN\s?GAS|MAX\s?(TOP|DIESEL)|PROLONGA)/.test(d),
  },
  {
    id: 'sprays-tecnicos-e-manutencao',
    style: 'spray-aerosol',
    match: (d) =>
      /(WD-?40|CAR\s?80|DESENGRIP|DESCARBONIZ|LIMPA\s?(CONTATO|TBI|CARBURADOR|FREIO)|WHITE\s?LUBE|GRAXA\s?BRANCA\s?SPRAY|\bSPRAY\b)/.test(d),
  },
  {
    id: 'estetica-automotiva-e-limpeza',
    style: 'wax-tin',
    match: (d) =>
      /(CERA\b|SHAMPOO|LAVA\s?AUTO|POLIDOR|MASSA\s?DE\s?POLIR|PRETINHO|REVITALIZ|SILICONE|APC\b|VONIXX|MEGUIAR|MICROFIBRA|ESTOPA|ESPONJA|FLANELA|LIMPA\s?(EST|VIDRO|PNEU|PAINEL|BAU)|DESENGRAX|DETALH|BRILHO)/.test(d),
  },
  {
    id: 'massas-consistentes-e-graxas',
    style: 'grease-pot',
    match: (d) => /(GRAXA|VASELINA|MASSA\s?CONSIST|LITHIUM|LITIO|CHASSIS|ROLAMENTO)/.test(d),
  },
  {
    id: 'oleos-para-motos',
    style: 'oil-bottle-1l',
    match: (d) => /(\bMOTO\b|\b4-?T\b|\b2-?T\b|YAMALUBE|MOBIL\s?SUPER\s?MOTO|ADVANCE\s?AX)/.test(d),
  },
  {
    id: 'hidraulicos-e-transmissao',
    style: 'oil-bottle-1l',
    match: (d) =>
      /(\bATF\b|DEXRON|TEXAMATIC|HIDRAULIC|DIRECAO|CVT\b|DCT\b|\bRANDO\b|\bCAPELLA\b|\bREGAL\b|\bHYDRA\b|\bTELLUS\b|\bDTE\b|\bAW\s?(32|46|68)\b|TRANSMISSAO\s?AUTOMAT|FLUIDO\s?TRANSM)/.test(d),
  },
  {
    id: 'linha-industrial',
    style: 'heavy-bucket-20l',
    match: (d) =>
      /(200\s?(L|LT|LTS|LITRO)|205\s?(L|LT|LTS|LITRO)|TAMBOR|ISO\s?VG|\bMEROPA\b|\bGEAR\s?\d{2,3}\b|\bOMALA\b|\bCORENA\b|\bTURBINA\b|\bCOMPRESSOR\b|\bUSINAGEM\b|\bCORTE\b)/.test(d),
  },
  {
    id: 'oleos-pesados-e-engrenagens',
    style: 'heavy-bucket-20l',
    match: (d, tipo) =>
      tipo === 'industrial' ||
      /(\bDIESEL\b|EXTRA\s?TURBO|TOP\s?TURBO|DELVAC|RIMULA|URSA|ROTELLA|\bTRM-?[45]\b|\bGL-?[45]\b|MULTIGEAR|UNIVERSAL\s?EP|\bEP\s?(80|85|90|140)\b|75W-?90|80W-?90|85W-?140|SAE\s?(40|50|90|140)\b|ENGRENAG|DIFERENCIAL|CAMBIO|20\s?(L|LT|LTS|LITRO))/.test(d),
  },
];

// Live rows carry no category column; classify by keyword onto all 16 catalog families.
function inferCategory(desc: string, tipoItem?: string | null): { id: string; name: string; style: ContainerStyle } {
  const d = desc.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const hit = CATEGORY_RULES.find((rule) => rule.match(d, tipoItem));
  const id = hit?.id || 'oleos-para-carros';
  return { id, name: CATEGORY_MAP[id]?.name || 'Óleos para Carros', style: hit?.style || 'oil-bottle-1l' };
}

// Live rows carry no structured spec column, so parse viscosity from the product text.
export function extractViscosity(text: string): string[] {
  const upper = text.toUpperCase();
  const multi = upper.match(/\b(\d{1,2}W)-?(\d{2,3})\b/);
  if (multi) return [`${multi[1]}-${multi[2]}`];
  const mono = upper.match(/\bSAE\s?(\d{2,3})\b/);
  if (mono) return [`SAE ${mono[1]}`];
  return [];
}

export function extractPackaging(text: string): string | undefined {
  const match = text.toUpperCase().match(/\b(\d+(?:[.,]\d+)?)\s*(LITROS?|LTS?|L|ML|KG|G)\b/);
  if (!match) return undefined;
  const unit = /^(LITROS?|LTS?|L)$/.test(match[2]) ? 'L' : match[2];
  return `${match[1].replace(',', '.')} ${unit}`;
}

// Supabase's descricao_limpa often prepends the brand; strip it so UI labels ("Brand — Name") don't repeat it.
export function stripLeadingBrand(name: string, brand: string): string {
  const cleanBrand = brand.trim();
  if (!cleanBrand) return name;
  const escaped = cleanBrand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`^${escaped}(?:[\\s\\-–—:/]+)`, 'i');
  let result = name.trim();
  while (pattern.test(result)) {
    const next = result.replace(pattern, '').trim();
    if (!next) break;
    result = next;
  }
  return result;
}

export function mapSupabaseRowToProduct(row: SupabaseProdutoRow): Product {
  const rawName = (row.descricao_limpa || row.descricao_original || `Produto ${row.codigo}`).trim();
  const brand = (row.marca || 'CEDEP').trim();
  const name = stripLeadingBrand(rawName, brand);
  const rawText = `${rawName} ${row.descricao_original || ''}`;
  const cat = inferCategory(`${brand} ${rawText}`, row.tipo_item);
  const viscosity = extractViscosity(rawText);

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
    packaging:
      extractPackaging(rawText) ||
      (row.tipo_item === 'industrial' ? 'Embalagem Industrial (20L / 200L)' : 'Unidade'),
    application: 'Linha Automotiva',
    containerStyle: cat.style,
    image: row.imagem_url || undefined,
    availabilityStatus: 'sob_consulta',
  };
}

export async function fetchProdutosSupabase(): Promise<Product[]> {
  if (!supabase) {
    console.warn('Supabase não configurado (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY ausentes); usando catálogo local.');
    return [];
  }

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
