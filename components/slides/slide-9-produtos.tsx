import { Package, Clock, Users, Target, BarChart3, FileText, Settings, AlertTriangle } from "lucide-react"

export default function Slide9Produtos() {
  const produtos = [
    {
      nome: "Dashboard LM End-to-End",
      periodicidade: "Tempo real (atualização diária)",
      audiencia: "Toda a CT + Lideranças",
      impacto: "Visibilidade consolidada",
      icon: BarChart3,
      color: "#3483FA"
    },
    {
      nome: "Scorecard MLP",
      periodicidade: "Quinzenal",
      audiencia: "SRM + MLPs + Lideranças",
      impacto: "Governança e accountability",
      icon: Target,
      color: "#00A650"
    },
    {
      nome: "Relatório de Risco LM",
      periodicidade: "Semanal",
      audiencia: "CT + Roteirização + SVC",
      impacto: "Antecipar riscos da próxima semana",
      icon: AlertTriangle,
      color: "#FF9800"
    },
    {
      nome: "Análise de Custo por MLP",
      periodicidade: "Mensal",
      audiencia: "Sr Mgrs",
      impacto: "Input para renegociação",
      icon: FileText,
      color: "#E91E63"
    },
    {
      nome: "Feedback Loop Roteirização",
      periodicidade: "Quinzenal",
      audiencia: "Roteirização",
      impacto: "Melhoria contínua de rotas",
      icon: Settings,
      color: "#9C27B0"
    },
    {
      nome: "Report do POC (MLB/MLM/MLA)",
      periodicidade: "Durante POC (4 semanas)",
      audiencia: "Governance (Will + Natalia)",
      impacto: "Decisão de escalar ou pausar",
      icon: Package,
      color: "#607D8B"
    }
  ]

  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-12 pt-8 pb-4">
        <div className="flex items-center gap-2 text-[#3483FA] text-sm font-medium mb-3">
          <Package className="w-4 h-4" />
          <span>Produtos da Área</span>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          O que a área entrega — produtos concretos, não só reuniões
        </h2>
        <p className="text-[#666666] text-base">
          Times estratégicos entregam produtos. Estes são os nossos.
        </p>
      </div>

      {/* Main Content - Table */}
      <div className="flex-1 px-12 py-4">
        <div className="bg-[#F5F5F5] rounded-xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-[#1A1A2E] text-white text-sm font-medium">
            <div className="col-span-4 px-4 py-3">PRODUTO</div>
            <div className="col-span-3 px-4 py-3 flex items-center gap-2">
              <Clock className="w-4 h-4" /> PERIODICIDADE
            </div>
            <div className="col-span-3 px-4 py-3 flex items-center gap-2">
              <Users className="w-4 h-4" /> AUDIÊNCIA
            </div>
            <div className="col-span-2 px-4 py-3 flex items-center gap-2">
              <Target className="w-4 h-4" /> IMPACTO
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-[#E0E0E0]">
            {produtos.map((produto, index) => (
              <div key={index} className="grid grid-cols-12 text-sm hover:bg-white transition-colors">
                <div className="col-span-4 px-4 py-4 flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${produto.color}15` }}
                  >
                    <produto.icon className="w-4 h-4" style={{ color: produto.color }} />
                  </div>
                  <span className="font-medium text-[#333333]">{produto.nome}</span>
                </div>
                <div className="col-span-3 px-4 py-4 flex items-center">
                  <span className="text-[#666666]">{produto.periodicidade}</span>
                </div>
                <div className="col-span-3 px-4 py-4 flex items-center">
                  <span className="text-[#666666]">{produto.audiencia}</span>
                </div>
                <div className="col-span-2 px-4 py-4 flex items-center">
                  <span
                    className="text-xs font-medium px-2 py-1 rounded-full"
                    style={{
                      backgroundColor: `${produto.color}15`,
                      color: produto.color
                    }}
                  >
                    {produto.impacto}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-[#F5F5F5] border-t border-[#E0E0E0]">
        <div className="flex items-center gap-3">
          <Package className="w-4 h-4 text-[#3483FA]" />
          <p className="text-[#666666] text-sm">
            Estes produtos substituem as rotinas operacionais atuais. Têm{" "}
            <span className="font-medium text-[#333333]">audiência definida</span>,{" "}
            <span className="font-medium text-[#333333]">frequência definida</span> e{" "}
            <span className="font-medium text-[#333333]">dono definido</span>.
          </p>
        </div>
      </div>
    </div>
  )
}
