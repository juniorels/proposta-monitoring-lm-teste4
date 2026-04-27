import { Target, Eye, BarChart3, Navigation, ChevronDown } from "lucide-react"

export default function Slide4Missao() {
  return (
    <div className="w-full h-full bg-[#FFE600] flex flex-col relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

      {/* Header */}
      <div className="px-12 pt-10 pb-4 relative z-10">
        <div className="flex items-center gap-2 text-[#1A1A2E]/70 text-sm font-medium mb-3">
          <Target className="w-4 h-4" />
          <span>Missão e Posicionamento</span>
        </div>
        <h2 className="text-4xl font-bold text-[#1A1A2E] mb-2">
          Missão da Nova Área
        </h2>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-12 py-4 flex flex-col justify-center items-center relative z-10">
        {/* Mission Statement */}
        <div className="bg-[#1A1A2E] rounded-2xl p-6 mb-5 max-w-4xl">
          <p className="text-lg text-white leading-relaxed">
            &ldquo;Ser a <span className="text-[#FFE600] font-semibold">fonte única de inteligência end-to-end</span> da
            operação Last Mile, gerando visibilidade, alertas
            antecipados e decisões orientadas a dados para
            reduzir custos, melhorar o DS e governar os MLPs —{" "}
            <span className="text-white/70">sem atuar na execução operacional do dia a dia.</span>&rdquo;
          </p>
        </div>

        {/* Positioning Diagram */}
        <div className="flex flex-col items-center">
          {/* Main Box */}
          <div className="bg-white rounded-xl p-5 shadow-lg border-2 border-[#1A1A2E] w-full max-w-xl">
            <div className="text-center">
              <h3 className="text-base font-bold text-[#1A1A2E] mb-2">
                ÁREA TÁTICA & ESTRATÉGICA CTM LM
              </h3>
              <div className="flex items-center justify-center gap-4 text-[#3483FA]">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span className="font-medium text-sm">Enxerga</span>
                </div>
                <span className="text-[#1A1A2E]">▸</span>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  <span className="font-medium text-sm">Analisa</span>
                </div>
                <span className="text-[#1A1A2E]">▸</span>
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4" />
                  <span className="font-medium text-sm">Direciona</span>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex flex-col items-center my-2">
            <ChevronDown className="w-6 h-6 text-[#1A1A2E]" />
            <span className="text-[#1A1A2E]/70 text-xs font-medium">governa / orienta</span>
          </div>

          {/* MLPs Box */}
          <div className="bg-white/80 rounded-xl p-4 shadow-lg border border-[#1A1A2E]/20 w-full max-w-xl">
            <div className="text-center">
              <h3 className="text-base font-bold text-[#1A1A2E] mb-1">
                MLPs (Execução)
              </h3>
              <p className="text-[#666666] text-xs">
                Monitoram, gerenciam alertas e reportam para a CTM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="px-12 py-5 bg-[#1A1A2E]">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-[#FFE600] rounded-full" />
          <p className="text-white/80 text-sm">
            <span className="text-[#FFE600] font-medium">Importante:</span> A área NÃO faz monitoramento de rota no dia a dia. Faz inteligência sobre o monitoramento.
          </p>
        </div>
      </div>
    </div>
  )
}
