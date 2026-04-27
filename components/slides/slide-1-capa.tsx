import { Truck, BarChart3, Target } from "lucide-react"

export default function Slide1Capa() {
  return (
    <div className="w-full h-full bg-[#1A1A2E] flex flex-col relative overflow-hidden">
      {/* Yellow accent line at top */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-[#FFE600]" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#FFE600]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-[#3483FA]/10 rounded-full blur-3xl" />

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center px-16 py-12 relative z-10">
        {/* Top badge */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center gap-2 bg-[#FFE600] text-[#1A1A2E] px-4 py-2 rounded-full">
            <Truck className="w-5 h-5" />
            <span className="font-semibold text-sm">Mercado Libre | Envíos</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold leading-tight mb-6 max-w-4xl">
          <span className="text-white block">Control Tower Monitoring LM</span>
          <span className="text-[#FFE600] block">Área Tática & Estratégica</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-white/70 mb-12 whitespace-nowrap">
          Da operação reativa à inteligência proativa: uma nova forma de monitorar a última milha
        </p>

        {/* Info cards */}
        <div className="flex gap-6">
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 px-5 py-3 rounded-lg">
            <BarChart3 className="w-5 h-5 text-[#3483FA]" />
            <span className="text-white/80 text-sm">Control Tower — Proposta de Estrutura</span>
          </div>
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 px-5 py-3 rounded-lg">
            <Target className="w-5 h-5 text-[#00A650]" />
            <span className="text-white/80 text-sm">Abril 2026</span>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="px-16 py-6 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#FFE600] rounded-lg flex items-center justify-center">
              <span className="font-bold text-[#1A1A2E] text-lg">M</span>
            </div>
            <div>
              <p className="text-white/40 text-xs uppercase tracking-wider">Contexto</p>
              <p className="text-white/70 text-sm">
                POC de delegação do monitoreo operacional aos MLPs em andamento
              </p>
            </div>
          </div>
          <div className="text-right">
          </div>
        </div>
      </div>
    </div>
  )
}
