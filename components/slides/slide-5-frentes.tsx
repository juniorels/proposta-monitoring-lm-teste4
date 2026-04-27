import { Search, Settings, BarChart2, Target, Layout, LineChart, AlertTriangle, Users, DollarSign, MapPin } from "lucide-react"

export default function Slide5Frentes() {
  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-12 pt-10 pb-4">
        <div className="flex items-center gap-2 text-[#3483FA] text-sm font-medium mb-3">
          <Layout className="w-4 h-4" />
          <span>O que a Área Faz</span>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          As 4 frentes de atuação da área
        </h2>
        <p className="text-[#666666] text-lg">
          Cada frente gera um produto concreto para o negócio
        </p>
      </div>

      {/* Main Content - 2x2 Grid */}
      <div className="flex-1 px-12 py-6">
        <div className="grid grid-cols-2 gap-6 h-full">
          {/* Card 1 - Inteligência de Dados */}
          <div className="bg-[#E3F2FD] rounded-xl p-6 border-l-4 border-[#3483FA]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#3483FA] rounded-lg flex items-center justify-center text-white font-bold">
                1
              </div>
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-[#3483FA]" />
                <h3 className="text-lg font-bold text-[#1A1A2E]">INTELIGÊNCIA DE DADOS LM</h3>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-[#333333]">
              <li className="flex items-start gap-2">
                <LineChart className="w-4 h-4 text-[#3483FA] mt-0.5 shrink-0" />
                <span>Dashboard end-to-end</span>
              </li>
              <li className="flex items-start gap-2">
                <BarChart2 className="w-4 h-4 text-[#3483FA] mt-0.5 shrink-0" />
                <span>Análise de padrões de falha e custo</span>
              </li>
              <li className="flex items-start gap-2">
                <Users className="w-4 h-4 text-[#3483FA] mt-0.5 shrink-0" />
                <span>Visão consolidada por SVC, MLP, região</span>
              </li>
              <li className="flex items-start gap-2">
                <Target className="w-4 h-4 text-[#3483FA] mt-0.5 shrink-0" />
                <span>KPIs semanais/mensais</span>
              </li>
            </ul>
          </div>

          {/* Card 2 - Interface com Roteirização */}
          <div className="bg-[#FFF3E0] rounded-xl p-6 border-l-4 border-[#FF9800]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#FF9800] rounded-lg flex items-center justify-center text-white font-bold">
                2
              </div>
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#FF9800]" />
                <h3 className="text-lg font-bold text-[#1A1A2E]">INTERFACE COM ROTEIRIZAÇÃO</h3>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-[#333333]">
              <li className="flex items-start gap-2">
                <LineChart className="w-4 h-4 text-[#FF9800] mt-0.5 shrink-0" />
                <span>Feedback de performance das rotas geradas</span>
              </li>
              <li className="flex items-start gap-2">
                <Target className="w-4 h-4 text-[#FF9800] mt-0.5 shrink-0" />
                <span>Inputs para otimização de roteiros</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#FF9800] mt-0.5 shrink-0" />
                <span>Alertas de desvio sistêmico de rota</span>
              </li>
            </ul>
          </div>

          {/* Card 3 - Governança de MLPs */}
          <div className="bg-[#E8F5E9] rounded-xl p-6 border-l-4 border-[#00A650]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#00A650] rounded-lg flex items-center justify-center text-white font-bold">
                3
              </div>
              <div className="flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-[#00A650]" />
                <h3 className="text-lg font-bold text-[#1A1A2E]">GOVERNANÇA DE MLPs</h3>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-[#333333]">
              <li className="flex items-start gap-2">
                <BarChart2 className="w-4 h-4 text-[#00A650] mt-0.5 shrink-0" />
                <span>Scorecard por MLP</span>
              </li>
              <li className="flex items-start gap-2">
                <Target className="w-4 h-4 text-[#00A650] mt-0.5 shrink-0" />
                <span>Acompanhamento de tarefas críticas delegadas vs retidas</span>
              </li>
              <li className="flex items-start gap-2">
                <LineChart className="w-4 h-4 text-[#00A650] mt-0.5 shrink-0" />
                <span>Planos de melhoria</span>
              </li>
              <li className="flex items-start gap-2">
                <Users className="w-4 h-4 text-[#00A650] mt-0.5 shrink-0" />
                <span>Penalização/premiação</span>
              </li>
            </ul>
          </div>

          {/* Card 4 - Decisões Estratégicas */}
          <div className="bg-[#FCE4EC] rounded-xl p-6 border-l-4 border-[#E91E63]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#E91E63] rounded-lg flex items-center justify-center text-white font-bold">
                4
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#E91E63]" />
                <h3 className="text-lg font-bold text-[#1A1A2E]">DECISÕES ESTRATÉGICAS</h3>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-[#333333]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E91E63] mt-0.5 shrink-0" />
                <span>Alocação de volume por MLP/região</span>
              </li>
              <li className="flex items-start gap-2">
                <DollarSign className="w-4 h-4 text-[#E91E63] mt-0.5 shrink-0" />
                <span>Subsídios para renegociação contratual</span>
              </li>
              <li className="flex items-start gap-2">
                <Users className="w-4 h-4 text-[#E91E63] mt-0.5 shrink-0" />
                <span>Expansão/retração de parceiros</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-[#F5F5F5] border-t border-[#E0E0E0]">
        <div className="flex items-center gap-2">
          <Settings className="w-4 h-4 text-[#FF9800]" />
          <p className="text-[#666666] text-sm">
            <span className="font-medium text-[#333333]">Destaque:</span> A Frente 2 (Interface com Roteirização) é o diferencial — pela primeira vez haverá um canal formal entre o resultado na rua e quem desenhou a rota.
          </p>
        </div>
      </div>
    </div>
  )
}
