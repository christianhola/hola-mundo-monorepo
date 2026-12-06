"use client";

import { useState } from "react";
import { Search, Plus, ArrowRight } from "lucide-react";
import { cn } from "@/helpers/common.helper";
import { Button } from "@plane/ui";
import { ConnectionCard, type ConnectionItem } from "./connection-card";
import { ConnectionDetail } from "./connection-detail";

// Sample data for the visual scaffold (frontend-only; to be wired to real data later)
export type ConnectionEntry = ConnectionItem & {
  category: string;
  installed?: boolean;
  featured?: boolean;
};

const SAMPLE_CONNECTIONS: ConnectionEntry[] = [
  { id: "github", name: "GitHub", description: "Gestiona PRs, issues, commits y flujos de código", icon: "/icons/connections/github.svg", category: "Desarrollo", installed: true, featured: false },
  { id: "notion", name: "Notion", description: "Conecta páginas, specs y bases de conocimiento", icon: "/icons/connections/notion.svg", category: "Productividad", installed: true, featured: false },
  { id: "google-drive", name: "Google Drive", description: "Busca y analiza documentos, hojas y archivos", icon: "/icons/connections/google-drive.svg", category: "Productividad", installed: false, featured: false },
  { id: "google-calendar", name: "Google Calendar", description: "Revisa agenda, reuniones y bloquea horarios", icon: "/icons/connections/google-calendar.svg", category: "Productividad", installed: false, featured: false },
  { id: "gmail", name: "Gmail", description: "Lee correos, resume hilos y redacta respuestas", icon: "/icons/connections/gmail.svg", category: "Productividad", installed: false, featured: false },
  { id: "slack", name: "Slack", description: "Envía resúmenes y lee canales del equipo", icon: "/icons/connections/slack.svg", category: "Productividad", installed: true, featured: false },
  { id: "figma", name: "Figma", description: "Inspecciona pantallas, tokens y componentes UI", icon: "/icons/connections/figma.svg", category: "Destacados", installed: false, featured: true },
  { id: "linear", name: "Linear", description: "Sincroniza issues, ciclos y hojas de ruta", icon: "/icons/connections/linear.svg", category: "Desarrollo", installed: false, featured: false },
  { id: "canva", name: "Canva", description: "Crea diseños, flyers y publicaciones visuales", icon: "/icons/connections/canva.svg", category: "Destacados", installed: false, featured: true },
  { id: "airtable", name: "Airtable", description: "Conecta bases de datos y tablas estructuradas", icon: "/icons/connections/airtable.svg", category: "Productividad", installed: false, featured: false },
];

const FILTER_PILLS = ["Destacados", "Productividad", "Desarrollo", "Instaladas"] as const;
type FilterPill = (typeof FILTER_PILLS)[number];

type Props = {
  onOpenDetail?: (id: string) => void;
};

export const ConnectionsDirectory = ({ onOpenDetail }: Props) => {
  const [activeTab, setActiveTab] = useState<"connections" | "skills">("connections");
  const [activeFilter, setActiveFilter] = useState<FilterPill>("Destacados");
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const installed = SAMPLE_CONNECTIONS.filter((c) => c.installed);

  const filtered = SAMPLE_CONNECTIONS.filter((c) => {
    if (query.trim()) {
      const q = query.toLowerCase();
      if (!c.name.toLowerCase().includes(q) && !c.description.toLowerCase().includes(q)) return false;
    }
    if (activeFilter === "Instaladas") return !!c.installed;
    if (activeFilter === "Destacados") return !!c.featured;
    return c.category === activeFilter;
  });

  if (selectedSlug) {
    return (
      <ConnectionDetail
        connectionSlug={selectedSlug}
        onBack={() => setSelectedSlug(null)}
        onOpenChat={(mention) => {
          setSelectedSlug(null);
          onOpenDetail?.(selectedSlug);
        }}
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col gap-6 bg-custom-background-100 px-6 py-6">
      {/* Top switcher + actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-custom-background-90 p-1">
          <button
            type="button"
            onClick={() => setActiveTab("connections")}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              activeTab === "connections"
                ? "bg-custom-background-100 text-custom-text-100 shadow-custom-shadow-xs"
                : "text-custom-text-300 hover:text-custom-text-100"
            )}
          >
            Conexiones
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("skills")}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              activeTab === "skills"
                ? "bg-custom-background-100 text-custom-text-100 shadow-custom-shadow-xs"
                : "text-custom-text-300 hover:text-custom-text-100"
            )}
          >
            Habilidades
          </button>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-custom-text-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar conexiones..."
              className="w-full rounded-md border border-custom-border-200 bg-custom-background-100 py-2 pl-9 pr-3 text-sm text-custom-text-100 placeholder:text-custom-text-400 outline-none focus:border-custom-primary-100"
            />
          </div>
          <Button variant="primary" size="sm" prependIcon={<Plus className="h-3.5 w-3.5" />}>
            Crear conexión
          </Button>
        </div>
      </div>

      {/* Installed strip */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-custom-text-400">Instaladas</h3>
        <div className="flex flex-wrap items-center gap-2">
          {installed.length === 0 ? (
            <span className="text-sm text-custom-text-300">Sin conexiones instaladas</span>
          ) : (
            installed.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedSlug(c.id)}
                title={c.name}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-custom-border-200 bg-custom-background-90 transition-colors hover:bg-custom-background-80"
              >
                <img src={c.icon} alt={c.name} className="h-5 w-5" />
              </button>
            ))
          )}
        </div>
      </div>

      {/* Featured hero banner */}
      <div className="overflow-hidden rounded-2xl border border-custom-border-200 bg-gradient-to-br from-custom-primary-100/20 via-custom-background-80 to-custom-background-90 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-custom-primary-100/30">
              <img src="/icons/connections/canva.svg" alt="Canva" className="h-7 w-7" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold text-custom-text-100">Crea con Canva</h2>
              <p className="text-sm text-custom-text-300">Diseña posts y presentaciones al instante</p>
            </div>
            <Button variant="primary" size="sm" className="ml-2">
              Ver / Probar
            </Button>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="rounded-full border border-custom-border-300 bg-custom-background-80 px-3 py-1 text-xs font-medium text-custom-text-100">
              @Canva crea un post
            </span>
            <div className="rounded-lg border border-custom-border-200 bg-custom-background-100/60 px-3 py-2 text-xs text-custom-text-300 backdrop-blur">
              Vista previa del diseño generado
            </div>
          </div>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_PILLS.map((pill) => (
          <button
            key={pill}
            type="button"
            onClick={() => setActiveFilter(pill)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              activeFilter === pill
                ? "border border-custom-border-300 bg-custom-background-80 text-custom-text-100"
                : "text-custom-text-300 hover:bg-custom-background-80/60"
            )}
          >
            {pill}
          </button>
        ))}
      </div>

      {/* Directory grid */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-custom-border-200 bg-custom-background-90 px-4 py-3 transition-colors hover:bg-custom-background-80"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-custom-background-80">
                <img src={c.icon} alt={c.name} className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-custom-text-100">{c.name}</p>
                <p className="truncate text-xs text-custom-text-300">{c.description}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSlug(c.id)}
              className="flex-shrink-0 rounded-md border border-custom-border-200 bg-custom-background-100 px-3 py-1.5 text-xs font-medium text-custom-text-100 transition-colors hover:bg-custom-background-80"
            >
              {c.installed ? "Abrir" : "Instalar"}
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full flex h-32 items-center justify-center rounded-md bg-custom-background-80">
            <p className="text-sm text-custom-text-300">No hay conexiones en esta categoría.</p>
          </div>
        )}
      </div>
    </div>
  );
};