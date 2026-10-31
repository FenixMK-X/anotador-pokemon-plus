import React, { useState, useEffect, useMemo } from 'react';
import { Search, MapPin, CheckCircle2, XCircle, AlertCircle, RefreshCw, Sparkles, Filter, ChevronDown, Check } from 'lucide-react';
import { getCanonicalRoutes, type CanonicalRoute } from '@/data/regionRoutes';
import { pokedex } from '@/data/pokedex';

export type RouteStatus = 'available' | 'captured' | 'failed' | 'dupe';

export interface RouteEntry {
  routeId: string;
  status: RouteStatus;
  species?: string;
  notes?: string;
  updatedAt?: number;
}

interface RegionRoutesTrackerProps {
  regionId: string;
  regionName: string;
}

const STATUS_CONFIG: Record<RouteStatus, { label: string; bg: string; text: string; border: string; icon: string }> = {
  available: {
    label: 'Disponible',
    bg: 'bg-white/5',
    text: 'text-white/60',
    border: 'border-white/10',
    icon: '⏳',
  },
  captured: {
    label: 'Capturado',
    bg: 'bg-emerald-500/15',
    text: 'text-emerald-400 font-bold',
    border: 'border-emerald-500/30',
    icon: '✅',
  },
  failed: {
    label: 'Fallido',
    bg: 'bg-red-500/15',
    text: 'text-red-400 font-bold',
    border: 'border-red-500/30',
    icon: '❌',
  },
  dupe: {
    label: 'Dupe / Rep.',
    bg: 'bg-purple-500/15',
    text: 'text-purple-400 font-bold',
    border: 'border-purple-500/30',
    icon: '🔁',
  },
};

const speciesMap = new Map(pokedex.map(p => [p.name.toLowerCase(), p]));

export const RegionRoutesTracker: React.FC<RegionRoutesTrackerProps> = ({ regionId, regionName }) => {
  const canonicalRoutes = useMemo(() => getCanonicalRoutes(regionId), [regionId]);
  const storageKey = `megalocker-routes-${regionId}`;

  const [entries, setEntries] = useState<Record<string, RouteEntry>>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error reading routes cache:', e);
    }
    return {};
  });

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<RouteStatus | 'all'>('all');
  const [editingSpeciesRouteId, setEditingSpeciesRouteId] = useState<string | null>(null);
  const [speciesInput, setSpeciesInput] = useState('');

  // Sincronizar en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(entries));
    } catch (e) {
      console.warn('Error saving routes cache:', e);
    }
  }, [entries, storageKey]);

  const updateRouteStatus = (routeId: string, status: RouteStatus) => {
    setEntries(prev => ({
      ...prev,
      [routeId]: {
        ...(prev[routeId] || { routeId }),
        status,
        updatedAt: Date.now(),
      },
    }));
  };

  const updateRouteSpecies = (routeId: string, species: string) => {
    setEntries(prev => ({
      ...prev,
      [routeId]: {
        ...(prev[routeId] || { routeId, status: 'captured' }),
        species,
        // Si asigna una especie y estaba en 'available', pasarlo a 'captured'
        status: (prev[routeId]?.status === 'available' || !prev[routeId]?.status) ? 'captured' : prev[routeId].status,
        updatedAt: Date.now(),
      },
    }));
    setEditingSpeciesRouteId(null);
    setSpeciesInput('');
  };

  // Filtrado de rutas
  const filteredRoutes = useMemo(() => {
    const q = search.toLowerCase().trim();
    return canonicalRoutes.filter(route => {
      const entry = entries[route.id];
      const matchesSearch = !q || route.name.toLowerCase().includes(q) || (entry?.species && entry.species.toLowerCase().includes(q));
      const currentStatus: RouteStatus = entry?.status || 'available';
      const matchesFilter = filterStatus === 'all' || currentStatus === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [canonicalRoutes, entries, search, filterStatus]);

  // Contadores
  const stats = useMemo(() => {
    let captured = 0;
    let failed = 0;
    let dupe = 0;
    let available = 0;

    canonicalRoutes.forEach(r => {
      const st = entries[r.id]?.status || 'available';
      if (st === 'captured') captured++;
      else if (st === 'failed') failed++;
      else if (st === 'dupe') dupe++;
      else available++;
    });

    return { total: canonicalRoutes.length, captured, failed, dupe, available };
  }, [canonicalRoutes, entries]);

  // Sugerencias de especies mientras escribe
  const speciesSuggestions = useMemo(() => {
    if (!speciesInput.trim() || speciesInput.length < 2) return [];
    const q = speciesInput.toLowerCase().trim();
    return pokedex.filter(p => p.name.toLowerCase().includes(q)).slice(0, 5);
  }, [speciesInput]);

  return (
    <div className="space-y-4">
      {/* Resumen de Estadísticas de Nuzlocke */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="glass-card p-2.5 rounded-xl border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">🗺️</span>
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Total Rutas</div>
              <div className="text-base font-bold text-white font-mono">{stats.total}</div>
            </div>
          </div>
        </div>

        <div className="glass-card p-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">✅</span>
            <div>
              <div className="text-[10px] text-emerald-400/80 uppercase tracking-wider font-semibold">Capturados</div>
              <div className="text-base font-bold text-emerald-400 font-mono">{stats.captured}</div>
            </div>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 font-bold">{Math.round((stats.captured / (stats.total || 1)) * 100)}%</span>
        </div>

        <div className="glass-card p-2.5 rounded-xl border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">⏳</span>
            <div>
              <div className="text-[10px] text-white/50 uppercase tracking-wider font-semibold">Disponibles</div>
              <div className="text-base font-bold text-white/70 font-mono">{stats.available}</div>
            </div>
          </div>
        </div>

        <div className="glass-card p-2.5 rounded-xl border border-red-500/20 bg-red-500/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">❌</span>
            <div>
              <div className="text-[10px] text-red-400/80 uppercase tracking-wider font-semibold">Fallidos</div>
              <div className="text-base font-bold text-red-400 font-mono">{stats.failed}</div>
            </div>
          </div>
          {stats.dupe > 0 && (
            <span className="text-[10px] text-purple-400 font-mono" title={`${stats.dupe} repetidos`}>+{stats.dupe} dupe</span>
          )}
        </div>
      </div>

      {/* Barra de Filtro y Búsqueda */}
      <div className="flex flex-col sm:flex-row gap-2 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar ruta o Pokémon capturado..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-primary/50"
          />
        </div>

        {/* Chips de filtro */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto hide-scrollbar pb-1 sm:pb-0">
          {(['all', 'available', 'captured', 'failed', 'dupe'] as const).map(st => {
            const isActive = filterStatus === st;
            const label = st === 'all' ? `Todas (${canonicalRoutes.length})` : STATUS_CONFIG[st].label;
            return (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm font-bold'
                    : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lista de Rutas */}
      <div className="space-y-2">
        {filteredRoutes.length === 0 ? (
          <div className="p-8 text-center glass-card rounded-2xl border-white/5 text-muted-foreground text-xs">
            No se encontraron rutas con el filtro actual.
          </div>
        ) : (
          filteredRoutes.map(route => {
            const entry = entries[route.id];
            const currentStatus: RouteStatus = entry?.status || 'available';
            const cfg = STATUS_CONFIG[currentStatus];
            const pkm = entry?.species ? speciesMap.get(entry.species.toLowerCase()) : undefined;
            const isEditing = editingSpeciesRouteId === route.id;

            return (
              <div
                key={route.id}
                className={`p-3 rounded-xl border transition-all ${cfg.bg} ${cfg.border} hover:border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
              >
                {/* Info de la Ruta */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center shrink-0">
                    {pkm ? (
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pkm.id}.png`}
                        alt={pkm.name}
                        className="w-8 h-8 object-contain"
                      />
                    ) : (
                      <MapPin className="w-4 h-4 text-white/50" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-white leading-tight">{route.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
                        {cfg.icon} {cfg.label}
                      </span>
                    </div>

                    {/* Especie Capturada / Selector */}
                    {isEditing ? (
                      <div className="relative mt-1.5 flex items-center gap-1.5">
                        <input
                          type="text"
                          value={speciesInput}
                          onChange={(e) => setSpeciesInput(e.target.value)}
                          placeholder="Nombre del Pokémon (ej. Pidgey)..."
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && speciesInput.trim()) {
                              updateRouteSpecies(route.id, speciesInput.trim());
                            } else if (e.key === 'Escape') {
                              setEditingSpeciesRouteId(null);
                            }
                          }}
                          className="px-2 py-0.5 rounded-lg bg-black/60 border border-primary/50 text-xs text-white focus:outline-none w-48"
                        />
                        <button
                          onClick={() => {
                            if (speciesInput.trim()) {
                              updateRouteSpecies(route.id, speciesInput.trim());
                            } else {
                              setEditingSpeciesRouteId(null);
                            }
                          }}
                          className="p-1 rounded bg-primary text-black font-bold text-[10px] hover:brightness-110"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingSpeciesRouteId(null)}
                          className="text-[10px] text-white/50 hover:text-white px-1"
                        >
                          ✕
                        </button>

                        {/* Dropdown de sugerencias */}
                        {speciesSuggestions.length > 0 && (
                          <div className="absolute top-full left-0 mt-1 w-48 bg-[#090d16] border border-white/20 rounded-lg shadow-xl z-30 overflow-hidden divide-y divide-white/5">
                            {speciesSuggestions.map(s => (
                              <button
                                key={s.id}
                                onClick={() => updateRouteSpecies(route.id, s.name)}
                                className="w-full px-2 py-1 text-left text-xs text-white/80 hover:bg-white/10 flex items-center gap-2"
                              >
                                <img
                                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${s.id}.png`}
                                  alt={s.name}
                                  className="w-5 h-5 object-contain"
                                />
                                <span>{s.name}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="mt-1 flex items-center gap-2">
                        {entry?.species ? (
                          <button
                            onClick={() => {
                              setEditingSpeciesRouteId(route.id);
                              setSpeciesInput(entry.species || '');
                            }}
                            className="text-[11px] text-white/80 font-medium hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
                            title="Haz clic para cambiar Pokémon"
                          >
                            <span>Capturado:</span>
                            <span className="font-bold text-amber-300 underline underline-offset-2">{entry.species}</span>
                            <span className="text-[10px] text-white/30">✏️</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingSpeciesRouteId(route.id);
                              setSpeciesInput('');
                            }}
                            className="text-[10px] text-white/40 hover:text-primary transition-colors cursor-pointer flex items-center gap-1"
                          >
                            <span>+ Registrar Pokémon capturado</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Botones de Cambio Rápido de Estado */}
                <div className="flex items-center gap-1 self-end sm:self-center shrink-0">
                  <button
                    onClick={() => updateRouteStatus(route.id, 'captured')}
                    title="Marcar como Capturado"
                    className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                      currentStatus === 'captured'
                        ? 'bg-emerald-500 text-black shadow-sm'
                        : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                    }`}
                  >
                    ✅ Capturado
                  </button>

                  <button
                    onClick={() => updateRouteStatus(route.id, 'failed')}
                    title="Marcar como Fallido (Huyó / Se debilitó)"
                    className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                      currentStatus === 'failed'
                        ? 'bg-red-500 text-white shadow-sm'
                        : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                    }`}
                  >
                    ❌ Fallido
                  </button>

                  <button
                    onClick={() => updateRouteStatus(route.id, 'dupe')}
                    title="Marcar como Cláusula Duplicado (Repetido)"
                    className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                      currentStatus === 'dupe'
                        ? 'bg-purple-500 text-white shadow-sm'
                        : 'bg-purple-500/10 text-purple-400 hover:bg-purple-500/20'
                    }`}
                  >
                    🔁 Dupe
                  </button>

                  <button
                    onClick={() => updateRouteStatus(route.id, 'available')}
                    title="Restablecer a Disponible"
                    className={`px-1.5 py-1 rounded-md text-[10px] transition-all cursor-pointer text-white/40 hover:text-white hover:bg-white/10`}
                  >
                    ↺
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
