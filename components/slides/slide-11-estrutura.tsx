import { Users, UserCircle, BarChart3, Target, Settings } from "lucide-react"

export default function Slide11Estrutura() {
  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-12 pt-8 pb-4">
        <div className="flex items-center gap-2 text-[#3483FA] text-sm font-medium mb-3">
          <Users className="w-4 h-4" />
          <span>Estrutura Proposta da Área</span>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          Uma área enxuta com perfil analítico — não operacional
        </h2>
        <p className="text-[#666666] text-base">
          Estrutura mínima viável.
        </p>
      </div>

      {/* Main Content - Org Chart */}
      <div className="flex-1 px-12 py-4 flex flex-col items-center justify-center">
        {/* Head */}
        <div className="bg-[#1A1A2E] rounded-xl p-4 w-72">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#FFE600] rounded-full flex items-center justify-center">
              <UserCircle className="w-6 h-6 text-[#1A1A2E]" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Head / Referência Estratégica</h3>
              <p className="text-[#FFE600] text-sm">LM CTM</p>
            </div>
          </div>
        </div>

        {/* Connector Lines - SVG for proper alignment */}
        <svg width="560" height="40" className="shrink-0">
          {/* Vertical line from Head */}
          <line x1="280" y1="0" x2="280" y2="15" stroke="#D0D0D0" strokeWidth="2" />
          {/* Horizontal line */}
          <line x1="93" y1="15" x2="467" y2="15" stroke="#D0D0D0" strokeWidth="2" />
          {/* Three vertical lines down */}
          <line x1="93" y1="15" x2="93" y2="40" stroke="#D0D0D0" strokeWidth="2" />
          <line x1="280" y1="15" x2="280" y2="40" stroke="#D0D0D0" strokeWidth="2" />
          <line x1="467" y1="15" x2="467" y2="40" stroke="#D0D0D0" strokeWidth="2" />
        </svg>

        {/* Three branches */}
        <div className="flex gap-6">
          {/* Branch 1 - Analytics & BI */}
          <div className="bg-[#E3F2FD] rounded-xl p-4 w-44 border-2 border-[#3483FA]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#3483FA] rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <h4 className="font-bold text-[#1A1A2E] text-sm">Analytics & BI</h4>
            </div>
            <ul className="space-y-1 text-xs text-[#333333]">
              <li>• Dashboards</li>
              <li>• KPIs/métricas</li>
              <li>• Relatório risco</li>
              <li>• Análise custo</li>
            </ul>
          </div>

          {/* Branch 2 - Governança MLP */}
          <div className="bg-[#E8F5E9] rounded-xl p-4 w-44 border-2 border-[#00A650]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#00A650] rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              <h4 className="font-bold text-[#1A1A2E] text-sm">Governança MLP</h4>
            </div>
            <ul className="space-y-1 text-xs text-[#333333]">
              <li>• Scorecard MLP</li>
              <li>• Tarefas críticas</li>
              <li>• Planos de melhoria</li>
            </ul>
          </div>

          {/* Branch 3 - Interface Roteirização */}
          <div className="bg-[#FFF3E0] rounded-xl p-4 w-44 border-2 border-[#FF9800]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#FF9800] rounded-lg flex items-center justify-center">
                <Settings className="w-4 h-4 text-white" />
              </div>
              <h4 className="font-bold text-[#1A1A2E] text-sm">Interface Roteirização</h4>
            </div>
            <ul className="space-y-1 text-xs text-[#333333]">
              <li>• Feedback loop</li>
              <li>• Análise de desvio</li>
              <li>• Input p/ algoritmo</li>
            </ul>
          </div>
        </div>

        {/* Profiles Section */}
        <div className="mt-6 bg-[#F5F5F5] rounded-xl p-4 w-full max-w-2xl">
          <h4 className="font-bold text-[#1A1A2E] text-sm mb-3">PERFIS-CHAVE:</h4>
          <div className="grid grid-cols-3 gap-4 text-xs text-[#333333]">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-[#3483FA] rounded-full mt-1 shrink-0" />
              <span>Analista de Dados / BI com experiência logística</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-[#00A650] rounded-full mt-1 shrink-0" />
              <span>Analista de Performance de Transportadores</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-[#FF9800] rounded-full mt-1 shrink-0" />
              <span>Analista de Operações com interface técnica</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-3 bg-[#FFE600] shrink-0">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-[#1A1A2E]" />
          <p className="text-[#1A1A2E] font-bold text-base">HEADCOUNT</p>
          <span className="text-[#333333] text-sm">(escala com a maturidade do POC)</span>
        </div>
      </div>
    </div>
  )
}
