import { Users, ArrowRight, Settings, Code, MapPin, Star, Truck } from "lucide-react"

export default function Slide8Stakeholders() {
  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-12 pt-6 pb-2">
        <div className="flex items-center gap-2 text-[#3483FA] text-sm font-medium mb-2">
          <Users className="w-4 h-4" />
          <span>Mapa de Stakeholders e Interações</span>
        </div>
        <h2 className="text-2xl font-bold text-[#1A1A2E] mb-1">
          A CTM como hub de inteligência entre todos os stakeholders
        </h2>
        <p className="text-[#666666] text-sm">
          Cada stakeholder recebe e entrega algo específico
        </p>
      </div>

      {/* Main Content - Radial Diagram */}
      <div className="flex-1 px-10 py-2 flex items-center justify-center">
        <div className="relative w-full max-w-3xl h-full min-h-[320px]">
          {/* Center - CT */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-36 h-36 bg-[#FFE600] rounded-full flex items-center justify-center shadow-xl border-3 border-[#1A1A2E]">
              <div className="text-center">
                <p className="font-bold text-[#1A1A2E] text-sm">CTM</p>
                <p className="font-bold text-[#1A1A2E] text-sm">ÁREA</p>
                <p className="font-bold text-[#1A1A2E] text-sm">TÁTICA &</p>
                <p className="font-bold text-[#1A1A2E] text-sm">ESTRATÉG.</p>
              </div>
            </div>
          </div>

          {/* Top - Roteirização */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2">
            <div className="bg-[#1A1A2E] rounded-lg p-2.5 w-40">
              <div className="flex items-center gap-1.5 mb-1">
                <Settings className="w-3.5 h-3.5 text-[#FFE600]" />
                <h4 className="font-bold text-white text-xs">ROTEIRIZAÇÃO</h4>
              </div>
              <div className="space-y-0.5 text-[10px]">
                <p className="text-[#FFE600]">◄ Feedback de desvio</p>
                <p className="text-white/70">► Parâmetros ajustados</p>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-0.5 h-6 bg-[#1A1A2E]" />
            </div>
          </div>

          {/* Left - SVC */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2">
            <div className="bg-[#3483FA] rounded-lg p-2.5 w-32">
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-white" />
                <h4 className="font-bold text-white text-xs">SVC</h4>
              </div>
              <div className="space-y-0.5 text-[10px]">
                <p className="text-white/90">(Operações)</p>
                <p className="text-white/70">Alertas táticos</p>
              </div>
            </div>
          </div>

          {/* Right - MLPs */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2">
            <div className="bg-[#00A650] rounded-lg p-2.5 w-32">
              <div className="flex items-center gap-1.5 mb-1">
                <Truck className="w-3.5 h-3.5 text-white" />
                <h4 className="font-bold text-white text-xs">MLPs</h4>
              </div>
              <div className="space-y-0.5 text-[10px]">
                <p className="text-white/90">Scorecard</p>
                <p className="text-white/70">Governança</p>
                <p className="text-white/70">Treinamento</p>
              </div>
            </div>
          </div>

          {/* Bottom Left - IT */}
          <div className="absolute bottom-2 left-12">
            <div className="bg-[#9C27B0] rounded-lg p-2.5 w-28">
              <div className="flex items-center gap-1.5 mb-1">
                <Code className="w-3.5 h-3.5 text-white" />
                <h4 className="font-bold text-white text-xs">IT</h4>
              </div>
              <div className="space-y-0.5 text-[10px]">
                <p className="text-white/70">Pipelines</p>
                <p className="text-white/70">APIs</p>
              </div>
            </div>
          </div>

          {/* Bottom Center - MELI EXTRA */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
            <div className="bg-[#FF9800] rounded-lg p-2.5 w-32">
              <div className="flex items-center gap-1.5 mb-1">
                <Star className="w-3.5 h-3.5 text-white" />
                <h4 className="font-bold text-white text-xs">MELI EXTRA</h4>
              </div>
              <div className="space-y-0.5 text-[10px]">
                <p className="text-white/70">Bandeja TOC</p>
                <p className="text-white/70">Consultas</p>
              </div>
            </div>
          </div>

          {/* Bottom Right - NODOs */}
          <div className="absolute bottom-2 right-12">
            <div className="bg-[#607D8B] rounded-lg p-2.5 w-32">
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-white" />
                <h4 className="font-bold text-white text-xs">NODOs</h4>
              </div>
              <div className="space-y-0.5 text-[10px]">
                <p className="text-white/70">XPT+PLACES</p>
                <p className="text-white/70">Tempos de permanencias</p>
              </div>
            </div>
          </div>

          {/* Connection Lines - Visual only */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
            <line x1="50%" y1="28%" x2="50%" y2="42%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="4" />
            <line x1="18%" y1="50%" x2="38%" y2="50%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="4" />
            <line x1="82%" y1="50%" x2="62%" y2="50%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="4" />
            <line x1="22%" y1="78%" x2="40%" y2="58%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="4" />
            <line x1="50%" y1="88%" x2="50%" y2="62%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="4" />
            <line x1="78%" y1="78%" x2="60%" y2="58%" stroke="#E0E0E0" strokeWidth="2" strokeDasharray="4" />
          </svg>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-3 bg-[#1A1A2E]">
        <div className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-[#FFE600]" />
          <p className="text-white/80 text-xs">
            O diferencial desta área é ser o <span className="text-[#FFE600] font-medium">único ponto que enxerga TODOS os fluxos simultaneamente</span>.
          </p>
        </div>
      </div>
    </div>
  )
}
