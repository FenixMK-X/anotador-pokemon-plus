import { useState, useMemo, useDeferredValue, memo, Fragment } from 'react';
import { Layout } from '@/components/Layout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Sparkles, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { pokedex, PokemonFullData } from '@/data/pokedex';
import { pokemonEvolutions } from '@/data/pokemonEvolutions';

/*
 * Pokédex ligera:
 * - No renderiza ningún Pokémon hasta que el usuario busca por nombre
 *   o abre una generación (todo minimizado por defecto).
 * - Los Pokémon se agrupan en familias evolutivas (Bulbasaur → Ivysaur → Venusaur),
 *   construidas una sola vez a nivel de módulo.
 * - La búsqueda es solo por nombre y muestra como máximo MAX_SEARCH_RESULTS familias.
 */

const MAX_SEARCH_RESULTS = 10;

const GEN_REGIONS = ['Kanto', 'Johto', 'Hoenn', 'Sinnoh', 'Teselia', 'Kalos', 'Alola', 'Galar'];

const genBadgeColors: Record<number, string> = {
  1: 'bg-red-500/20 text-red-400 border-red-500/30',
  2: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  3: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  4: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  5: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  6: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  7: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  8: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

const typeColors: Record<string, string> = {
  normal: 'bg-stone-400 text-white',
  fire: 'bg-red-500 text-white',
  water: 'bg-blue-500 text-white',
  electric: 'bg-yellow-400 text-yellow-950',
  grass: 'bg-green-500 text-white',
  ice: 'bg-cyan-300 text-cyan-950',
  fighting: 'bg-orange-700 text-white',
  poison: 'bg-purple-500 text-white',
  ground: 'bg-amber-600 text-white',
  flying: 'bg-indigo-300 text-indigo-950',
  psychic: 'bg-pink-500 text-white',
  bug: 'bg-lime-500 text-lime-950',
  rock: 'bg-stone-600 text-white',
  ghost: 'bg-violet-700 text-white',
  dragon: 'bg-indigo-600 text-white',
  dark: 'bg-slate-800 text-white',
  steel: 'bg-slate-400 text-slate-950',
  fairy: 'bg-pink-300 text-pink-950'
};

const typeLabels: Record<string, string> = {
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  electric: 'Eléctrico',
  grass: 'Planta',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  dark: 'Siniestro',
  steel: 'Acero',
  fairy: 'Hada'
};

/* ============ Construcción de familias evolutivas (una sola vez) ============ */

interface EvoNode {
  name: string;
  children: { method: string; node: EvoNode }[];
}

interface EvoFamily {
  key: string;
  gen: number;
  root: EvoNode;
  memberCount: number;
  searchText: string;
}

// Normaliza para emparejar nombres entre la dex y la tabla de evoluciones
// ("Farfetch'd" vs "Farfetchd", "Mr. Mime", "Ho-Oh", etc.)
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9áéíóúñü♀♂]/g, '');

const pokedexByNorm = new Map<string, PokemonFullData>(
  pokedex.map(p => [norm(p.name), p])
);

function buildFamilies(): EvoFamily[] {
  const displayName = new Map<string, string>();
  const genByName = new Map<string, number>();
  const targetNames = new Set<string>();
  const edgeKeys = new Set<string>();
  const childrenByName = new Map<string, { to: string; method: string }[]>();

  for (const e of pokemonEvolutions) {
    const from = norm(e.name);
    if (!displayName.has(from)) displayName.set(from, e.name);
    genByName.set(from, Math.min(genByName.get(from) ?? 99, e.generation));
    if (e.evolvesTo) {
      const to = norm(e.evolvesTo);
      if (!displayName.has(to)) displayName.set(to, e.evolvesTo);
      targetNames.add(to);
      const key = `${from}|${to}|${e.method ?? ''}`;
      if (!edgeKeys.has(key)) {
        edgeKeys.add(key);
        const edge = { to, method: e.method ?? '' };
        const list = childrenByName.get(from);
        if (list) list.push(edge);
        else childrenByName.set(from, [edge]);
      }
    }
  }

  const buildNode = (name: string, seen: Set<string>): EvoNode => {
    seen.add(name);
    const kids = (childrenByName.get(name) ?? [])
      .filter(c => !seen.has(c.to))
      .map(c => ({ method: c.method, node: buildNode(c.to, new Set(seen)) }));
    return { name: displayName.get(name) ?? name, children: kids };
  };

  const collect = (node: EvoNode, out: string[]) => {
    out.push(node.name);
    for (const c of node.children) collect(c.node, out);
  };

  const families: EvoFamily[] = [];
  const covered = new Set<string>();

  for (const [normName] of nameGroupEntries(genByName)) {
    if (targetNames.has(normName)) continue; // no es raíz
    const root = buildNode(normName, new Set());
    const names: string[] = [];
    collect(root, names);
    names.forEach(n => covered.add(norm(n)));
    families.push({
      key: normName,
      gen: genByName.get(normName) ?? 1,
      root,
      memberCount: names.length,
      searchText: names.map(n => n.toLowerCase()).join('|'),
    });
  }

  // Pokémon sin entrada en la tabla de evoluciones (legendarios, singulares, etc.)
  for (const p of pokedex) {
    const n = norm(p.name);
    if (covered.has(n)) continue;
    covered.add(n);
    families.push({
      key: n,
      gen: p.generation,
      root: { name: p.name, children: [] },
      memberCount: 1,
      searchText: p.name.toLowerCase(),
    });
  }

  return families;
}

function nameGroupEntries(map: Map<string, number>) {
  return map.entries();
}

const families = buildFamilies();

// Familias agrupadas por generación, ordenadas por id del primer miembro
const familiesByGen: EvoFamily[][] = Array.from({ length: 9 }, () => []);
const pokemonCountByGen: number[] = new Array(9).fill(0);
{
  const idOf = (f: EvoFamily) => pokedexByNorm.get(norm(f.root.name))?.id ?? 9999;
  for (const f of families) {
    familiesByGen[f.gen]?.push(f);
    pokemonCountByGen[f.gen] += f.memberCount;
  }
  for (let g = 1; g <= 8; g++) familiesByGen[g].sort((a, b) => idOf(a) - idOf(b));
}

/* ============ Componentes ============ */

function EvoArrow({ method }: { method?: string }) {
  return (
    <div className="flex flex-col items-center px-0.5 max-w-[76px] flex-shrink-0">
      <ArrowRight size={12} className="text-primary flex-shrink-0" />
      {method && (
        <span className="text-[8px] text-muted-foreground text-center leading-tight mt-0.5">
          {method}
        </span>
      )}
    </div>
  );
}

const MemberChip = memo(function MemberChip({ name, selected, onSelect }: { name: string; selected: boolean; onSelect: () => void }) {
  const data = pokedexByNorm.get(norm(name));
  return (
    <button
      onClick={onSelect}
      className={cn(
        "flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl border transition-colors min-w-[68px] flex-shrink-0",
        selected
          ? "bg-primary/15 border-primary/40"
          : "bg-white/5 border-white/10 active:bg-white/10"
      )}
    >
      {data && (
        <span className="text-[9px] font-mono text-muted-foreground leading-none">
          Nº {data.id.toString().padStart(3, '0')}
        </span>
      )}
      <span className="text-xs font-bold leading-tight text-center mt-0.5">{name}</span>
    </button>
  );
});

function ChainView({ node, selected, onSelect }: { node: EvoNode; selected: string; onSelect: (n: string) => void }) {
  // Camino lineal mientras haya un solo hijo
  const path: { node: EvoNode; method?: string }[] = [{ node }];
  let cur = node;
  while (cur.children.length === 1) {
    const c = cur.children[0];
    path.push({ node: c.node, method: c.method });
    cur = c.node;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-y-1.5">
        {path.map((seg, i) => (
          <Fragment key={`${seg.node.name}-${i}`}>
            {i > 0 && <EvoArrow method={seg.method} />}
            <MemberChip
              name={seg.node.name}
              selected={selected === seg.node.name}
              onSelect={() => onSelect(seg.node.name)}
            />
          </Fragment>
        ))}
      </div>
      {/* Ramificaciones (Eevee, Tyrogue, Wurmple, etc.) */}
      {cur.children.length > 1 && (
        <div className="mt-2 ml-1 pl-3 border-l-2 border-primary/20 space-y-2">
          {cur.children.map((c, i) => (
            <div key={`${c.node.name}-${i}`}>
              {c.method && (
                <span className="text-[9px] text-muted-foreground block mb-1">{c.method}</span>
              )}
              <ChainView node={c.node} selected={selected} onSelect={onSelect} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const FamilyCard = memo(function FamilyCard({ family }: { family: EvoFamily }) {
  const [selected, setSelected] = useState(family.root.name);
  const data = pokedexByNorm.get(norm(selected));

  return (
    <div className="glass-card p-3">
      <ChainView node={family.root} selected={selected} onSelect={setSelected} />
      <div className="mt-2.5 pt-2.5 border-t border-white/5">
        {data ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {data.types.map(t => (
              <span key={t} className={cn("px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide", typeColors[t])}>
                {typeLabels[t] || t}
              </span>
            ))}
            {data.abilities.map((a, i) => (
              <span
                key={i}
                className={cn(
                  "px-1.5 py-0.5 rounded text-[9px] font-medium border",
                  a.isHidden
                    ? "bg-purple-500/10 border-purple-500/30 text-purple-300"
                    : "bg-white/5 border-white/10 text-gray-300"
                )}
              >
                {a.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                {a.isHidden && <span className="opacity-70"> (Oculta)</span>}
              </span>
            ))}
          </div>
        ) : (
          <span className="text-[10px] text-muted-foreground italic">
            Forma regional — sin entrada en la dex nacional
          </span>
        )}
      </div>
    </div>
  );
});

export function PokedexContent({ showHero = true }: { showHero?: boolean }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [openGen, setOpenGen] = useState<number | null>(null);

  const deferredSearch = useDeferredValue(searchTerm);
  const query = deferredSearch.trim().toLowerCase();
  const searching = query.length > 0;

  const matches = useMemo(() => {
    if (!searching) return { list: [] as EvoFamily[], total: 0 };
    const found = families.filter(f => f.searchText.includes(query));
    return { list: found.slice(0, MAX_SEARCH_RESULTS), total: found.length };
  }, [query, searching]);

  return (
    <div className="flex flex-col">
      {showHero && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[2rem] mx-4 mt-4 mb-4 glass-panel border border-primary/20 shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/5" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.2),transparent_60%)]" />
          <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/20 blur-[60px]" />
          <div className="relative px-6 py-8">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-2xl gradient-gold flex items-center justify-center shadow-lg">
                <Sparkles className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-black text-foreground tracking-tight">Pokédex Nacional</h1>
                <p className="text-sm font-medium text-muted-foreground mt-1">Generaciones 1-8 • {pokedex.length} Pokémon</p>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <Badge className="bg-primary/20 text-primary border border-primary/30 text-xs px-3 py-1 font-semibold backdrop-blur-md">
                {families.length} Familias
              </Badge>
              <Badge variant="outline" className="text-xs text-muted-foreground border-white/10 bg-white/5">v5.0</Badge>
            </div>
          </div>
        </motion.div>
      )}

      <div className="px-4 mb-4 mt-2">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Buscar Pokémon por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 h-14 bg-white/5 border border-white/10 rounded-2xl focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium backdrop-blur-md shadow-inner text-base"
          />
        </div>
      </div>

      <div className="px-4 pb-4">
        {searching ? (
          /* ===== Resultados de búsqueda (solo mientras se escribe) ===== */
          matches.total === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground font-medium">No se encontraron Pokémon</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Prueba con otro nombre</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {matches.list.map(f => <FamilyCard key={f.key} family={f} />)}
              {matches.total > MAX_SEARCH_RESULTS && (
                <p className="text-center text-xs text-muted-foreground pt-1">
                  Mostrando {MAX_SEARCH_RESULTS} de {matches.total} — sigue escribiendo para acotar
                </p>
              )}
            </div>
          )
        ) : (
          /* ===== Generaciones (todo minimizado por defecto) ===== */
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground text-center pb-1">
              Toca una generación para verla, o busca un Pokémon por nombre
            </p>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(gen => {
              const isOpen = openGen === gen;
              return (
                <div key={gen} className="glass-card overflow-hidden">
                  <button
                    onClick={() => setOpenGen(isOpen ? null : gen)}
                    className="w-full flex items-center justify-between px-4 py-3.5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={cn("text-[10px] font-bold", genBadgeColors[gen])}>
                        Gen {gen}
                      </Badge>
                      <div>
                        <span className="font-display font-bold text-sm block">{GEN_REGIONS[gen - 1]}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {familiesByGen[gen].length} familias • {pokemonCountByGen[gen]} Pokémon
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={cn("text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="p-2.5 pt-0 space-y-2.5">
                          {familiesByGen[gen].map(f => <FamilyCard key={f.key} family={f} />)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PokedexPage() {
  return (
    <Layout>
      <PokedexContent />
    </Layout>
  );
}
