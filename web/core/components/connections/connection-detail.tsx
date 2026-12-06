"use client";

import { Button } from "@plane/ui";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/helpers/common.helper";

// Sample data for the visual scaffold (frontend-only)
const SAMPLE_CONNECTIONS: Record<
  string,
  { name: string; icon: string; subtitle: string; description: string; skills: string[]; examples: string[]; category: string }
> = {
  github: { name: "GitHub", icon: "/icons/connections/github.svg", subtitle: "Gestiona PRs, issues, commits y flujos de código", description: "Conecta tus repositorios de GitHub a Plane para sincronizar issues, pull requests y commits automáticamente en tu workspace.", skills: ["Leer repositorios", "Crear issues", "Revisar PRs"], examples: ["@GitHub revisa los últimos commits", "@GitHub crea un issue del bug actual"], category: "Desarrollo" },
  notion: { name: "Notion", icon: "/icons/connections/notion.svg", subtitle: "Conecta páginas, specs y bases de conocimiento", description: "Conecta tus páginas y bases de datos de Notion para buscar, resumir y crear notas desde Plane.", skills: ["Buscar páginas", "Resumir docs", "Crear notas"], examples: ["@Notion resume la especificación del sprint"], category: "Productividad" },
  "google-drive": { name: "Google Drive", icon: "/icons/connections/google-drive.svg", subtitle: "Busca y analiza documentos, hojas y archivos", description: "Busca y analiza documentos, hojas de cálculo y archivos almacenados en Google Drive.", skills: ["Buscar archivos", "Leer PDFs", "Extraer datos"], examples: ["@Google Drive busca el presupuesto Q4"], category: "Productividad" },
  "google-calendar": { name: "Google Calendar", icon: "/icons/connections/google-calendar.svg", subtitle: "Revisa agenda, reuniones y bloquea horarios", description: "Revisa tu agenda, reuniones y bloquea horarios directamente desde Plane.", skills: ["Ver agenda", "Crear eventos", "Buscar huecos"], examples: ["@Google Calendar qué reuniones tengo hoy"], category: "Productividad" },
  gmail: { name: "Gmail", icon: "/icons/connections/gmail.svg", subtitle: "Lee correos, resume hilos y redacta respuestas", description: "Lee correos, resume hilos y redacta respuestas sin salir de Plane.", skills: ["Leer correos", "Buscar hilos", "Crear borradores"], examples: ["@Gmail resume los correos sin leer de hoy"], category: "Productividad" },
  slack: { name: "Slack", icon: "/icons/connections/slack.svg", subtitle: "Envía resúmenes y lee canales del equipo", description: "Envía resúmenes y lee canales de Slack directamente desde tu workspace.", skills: ["Leer canales", "Enviar mensajes", "Resumir hilos"], examples: ["@Slack resume #general de hoy"], category: "Productividad" },
  figma: { name: "Figma", icon: "/icons/connections/figma.svg", subtitle: "Inspecciona pantallas, tokens y componentes UI", description: "Inspecciona pantallas, tokens y componentes de Figma sin salir de Plane.", skills: ["Leer frames", "Extraer tokens", "Ver comentarios"], examples: ["@Figma revisa los comentarios del diseño"], category: "Destacados" },
  linear: { name: "Linear", icon: "/icons/connections/linear.svg", subtitle: "Sincroniza issues, ciclos y hojas de ruta", description: "Sincroniza issues, ciclos y hojas de ruta de Linear con tu workspace de Plane.", skills: ["Listar issues", "Actualizar estados"], examples: ["@Linear muéstrame las tareas abiertas"], category: "Desarrollo" },
  canva: { name: "Canva", icon: "/icons/connections/canva.svg", subtitle: "Crea diseños, flyers y publicaciones visuales", description: "Crea diseños, flyers y publicaciones visuales al instante desde Plane.", skills: ["Generar diseños", "Buscar plantillas"], examples: ["@Canva crea un banner para redes"], category: "Destacados" },
  airtable: { name: "Airtable", icon: "/icons/connections/airtable.svg", subtitle: "Conecta bases de datos y tablas estructuradas", description: "Conecta bases de datos y tablas estructuradas de Airtable a tu workspace.", skills: ["Consultar registros", "Crear filas"], examples: ["@Airtable busca clientes activos"], category: "Productividad" },
};

type Props = {
  connectionSlug: string;
  onBack?: () => void;
  onOpenChat?: (mention: string) => void;
};

export const ConnectionDetail = ({ connectionSlug, onBack, onOpenChat }: Props) => {
  const data = SAMPLE_CONNECTIONS[connectionSlug] ?? SAMPLE_CONNECTIONS.github;
  const examples = data.examples.length ? data.examples : [`@${data.name} ayuda con una tarea`];

  return (
    <div className="flex h-full w-full flex-col gap-6 bg-custom-background-100 px-6 py-6">
      {/* Back */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-custom-text-300 hover:text-custom-text-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Conexiones
        </button>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-custom-background-80">
            <img src={data.icon} alt={data.name} className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-custom-text-100">{data.name}</h1>
            <p className="text-sm text-custom-text-300">{data.subtitle}</p>
          </div>
        </div>
        <Button variant="primary" size="sm">
          Instalar complemento
        </Button>
      </div>

      {/* Hero */}
      <div className="overflow-hidden rounded-2xl border border-custom-border-200 bg-gradient-to-br from-[#B8E7FA] via-[#8ED4F2] to-[#78CDB0] p-8">
        <div className="flex flex-col items-center gap-3">
          {examples.map((ex, idx) => (
            <div
              key={idx}
              className="flex w-full max-w-2xl items-center justify-between gap-3 rounded-full bg-white/88 px-5 py-3 shadow-sm backdrop-blur"
            >
              <span className="truncate text-sm font-medium text-[#202020]">{ex}</span>
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white text-[#303030]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Description */}
      <p className="text-base leading-relaxed text-custom-text-300">{data.description}</p>

      {/* Application section */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold text-custom-text-100">Aplicación</h2>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-custom-background-80">
            <img src={data.icon} alt={data.name} className="h-7 w-7" />
          </div>
          <span className="text-base text-custom-text-100">{data.name}</span>
        </div>
      </div>

      {/* Skills section */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold text-custom-text-100">Habilidades</h2>
        <div className="flex flex-wrap gap-2.5">
          {data.skills.map((s) => (
            <span
              key={s}
              className="flex items-center gap-2 rounded-full border border-custom-border-200 bg-custom-background-100 px-4 py-2.5 text-sm text-custom-text-100"
            >
              <span className="h-5 w-5 rounded bg-gradient-to-br from-custom-primary-100 to-custom-background-80" />
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};