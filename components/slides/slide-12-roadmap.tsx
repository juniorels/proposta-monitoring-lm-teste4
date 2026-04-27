import { Route, CheckCircle2, ArrowRight, Flag } from "lucide-react"

export default function Slide12Roadmap() {
  const fases = [
    {
      fase: "FASE 1",
      titulo: "FUNDAÇÃO",
      periodo: "Agora → Mai",
      color: "#3483FA",
      bgColor: "#E3F2FD",
      items: [
        "Concluir POC (4 semanas)",
        "Definir KPIs e produtos da área",
        "Estruturar Dashboard baseado no POC dashboard",
        "Definir estrutura da equipe"
      ],
      marco: "Dados POC validados"
    },
    {
      fase: "FASE 2",
      titulo: "GOVERNANÇA",
      periodo: "Jun → Jul",
      color: "#00A650",
      bgColor: "#E8F5E9",
      items: [
        "Lançar Scorecard MLP oficial",
        "Iniciar feedback loop com Roteirização",
        "Dashboard end-to-end v1 live",
        "1° Business Review LM completo"
      ],
      marco: "Scorecard + Dashboard live"
    },
    {
      fase: "FASE 3",
      titulo: "ESCALA",
      periodo: "Ago → Out",
      color: "#FF9800",
      bgColor: "#FFF8E1",
      items: [
        "Expandir POC para todos os SVCs",
        "Formalizar rituais com Roteirização",
        "Consolidar produtos da área",
        "1° Análise de custo por MLP"
      ],
      marco: "Área consolidada"
    },
    {
      fase: "FASE 4",
      titulo: "MATURIDADE",
      periodo: "Nov+",
      color: "#9C27B0",
      bgColor: "#F3E5F5",
      items: [
        "Modelos preditivos de DS e custo",
        "Alertas automáticos de degradação de MLP",
        "Scorecard contratual com MLPs",
        "Simulações de cenário (what-if)"
      ],
      marco: "Previsão de DS/custo"
    }
  ]

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-12 pt-8 pb-4">
        <div className="flex items-center gap-2 text-[#3483FA] text-sm font-medium mb-3">
          <Route className="w-4 h-4" />
          <span>Roadmap de Implantação</span>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          Roadmap — da conclusão do POC à área em plena operação
        </h2>
        <p className="text-[#666666] text-lg">
          Construído sobre a fundação que o POC já está criando
        </p>
      </div>

      {/* Main Content - Timeline */}
      <div className="flex-1 px-12 py-4">
        <div className="grid grid-cols-4 gap-4 h-full">
          {fases.map((fase, index) => (
            <div key={index} className="flex flex-col">
              {/* Phase Card */}
              <div
                className="rounded-xl p-5 flex-1 flex flex-col"
                style={{ backgroundColor: fase.bgColor }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-xs font-bold px-2 py-1 rounded"
                    style={{ backgroundColor: fase.color, color: 'white' }}
                  >
                    {fase.fase}
                  </span>
                  {index < fases.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#999999]" />
                  )}
                </div>

                <h3 className="font-bold text-[#1A1A2E] text-lg mb-1">{fase.titulo}</h3>
                <p className="text-xs text-[#666666] mb-4">{fase.periodo}</p>

                {/* Items */}
                <div className="space-y-2 flex-1">
                  {fase.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: fase.color }} />
                      <span className="text-xs text-[#333333]">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Marco */}
                <div
                  className="mt-4 p-3 rounded-lg border-2"
                  style={{ borderColor: fase.color, backgroundColor: 'white' }}
                >
                  <div className="flex items-center gap-2">
                    <Flag className="w-4 h-4" style={{ color: fase.color }} />
                    <span className="text-xs font-bold" style={{ color: fase.color }}>MARCO:</span>
                  </div>
                  <p className="text-xs text-[#333333] mt-1 font-medium">{fase.marco}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-12 py-2">
        <div className="flex items-center gap-2">
          {fases.map((fase, index) => (
            <div key={index} className="flex-1 flex items-center">
              <div
                className={`h-2 flex-1 rounded-full ${index === 0 ? 'opacity-100' : 'opacity-30'}`}
                style={{ backgroundColor: fase.color }}
              />
              {index < fases.length - 1 && (
                <ArrowRight className="w-4 h-4 text-[#CCCCCC] mx-1" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-[#1A1A2E]">
        <div className="flex items-center gap-2">
          <Flag className="w-4 h-4 text-[#FFE600]" />
          <p className="text-white/80 text-sm">
            A <span className="text-[#FFE600] font-medium">Fase 1 está acontecendo agora</span> — o POC é a fundação de tudo que vem depois.
          </p>
        </div>
      </div>
    </div>
  )
}
