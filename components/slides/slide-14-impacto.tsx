import { TrendingUp, Users, Settings, Target, DollarSign, AlertTriangle, BarChart3 } from "lucide-react"

export default function Slide14Impacto() {
  const alavancas = [
    {
      alavanca: "Delegação operacional aos MLPs (via POC)",
      estimativa: "Liberação de HC da CT para funções estratégicas",
      comoMedir: "Headcount antes vs depois",
      icon: Users,
      color: "#3483FA"
    },
    {
      alavanca: "Feedback loop com Roteirização",
      estimativa: "Redução de rotas cronicamente problemáticas",
      comoMedir: "% rotas com alerta sistêmico recorrente",
      icon: Settings,
      color: "#FF9800"
    },
    {
      alavanca: "Scorecard + governança ativa de MLPs",
      estimativa: "Redução na taxa de insucesso",
      comoMedir: "Taxa de insucesso por MLP",
      icon: Target,
      color: "#00A650"
    },
    {
      alavanca: "Alocação de volume baseada em dados",
      estimativa: "Redução no custo médio/entrega",
      comoMedir: "Custo por entrega por MLP",
      icon: DollarSign,
      color: "#E91E63"
    },
    {
      alavanca: "Antecipação de crises de MLPs",
      estimativa: "Redução de custo emergencial",
      comoMedir: "Eventos de ruptura por mês",
      icon: AlertTriangle,
      color: "#9C27B0"
    }
  ]

  return (
    <div className="w-full h-full bg-[#FFE600] flex flex-col relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

      {/* Header */}
      <div className="px-12 pt-8 pb-4 relative z-10">
        <div className="flex items-center gap-2 text-[#1A1A2E]/70 text-sm font-medium mb-3">
          <TrendingUp className="w-4 h-4" />
          <span>Impacto Esperado</span>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          Por que investir nessa área? Porque o retorno é mensurável
        </h2>
        <p className="text-[#333333] text-lg">
          Cada frente de atuação tem uma alavanca de redução de custo ou ganho de DS
        </p>
      </div>

      {/* Main Content - Impact Table */}
      <div className="flex-1 px-12 py-4 relative z-10">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-[#1A1A2E] text-white text-sm font-medium">
            <div className="col-span-5 px-4 py-3">ALAVANCA</div>
            <div className="col-span-4 px-4 py-3">ESTIMATIVA</div>
            <div className="col-span-3 px-4 py-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> COMO MEDIR
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-[#E0E0E0]">
            {alavancas.map((item, index) => (
              <div key={index} className="grid grid-cols-12 text-sm hover:bg-[#F5F5F5] transition-colors">
                <div className="col-span-5 px-4 py-4 flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <span className="font-medium text-[#333333]">{item.alavanca}</span>
                </div>
                <div className="col-span-4 px-4 py-4 flex items-center">
                  <span
                    className="text-sm font-semibold px-3 py-1.5 rounded-lg"
                    style={{
                      backgroundColor: `${item.color}15`,
                      color: item.color
                    }}
                  >
                    {item.estimativa}
                  </span>
                </div>
                <div className="col-span-3 px-4 py-4 flex items-center">
                  <span className="text-[#666666] text-sm">{item.comoMedir}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-[#1A1A2E] relative z-10">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#FFE600]" />
          <p className="text-white/80 text-sm">
            O <span className="text-[#FFE600] font-medium">baseline para medir impacto</span> deve ser capturado AGORA, antes de escalar o modelo. O POC cria essa oportunidade.
          </p>
        </div>
      </div>
    </div>
  )
}
