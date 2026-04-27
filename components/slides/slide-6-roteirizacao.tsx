import { Settings, ArrowLeftRight, Calendar, Target, AlertTriangle, TrendingUp, CheckCircle } from "lucide-react"

export default function Slide6Roteirizacao() {
  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      {/* Blue accent line at top */}
      <div className="h-1 bg-[#3483FA] shrink-0" />

      {/* Header */}
      <div className="px-10 pt-6 pb-3 shrink-0">
        <div className="flex items-center gap-2 text-[#3483FA] text-sm font-medium mb-2">
          <Settings className="w-4 h-4" />
          <span>Interface com Roteirização — Detalhe</span>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          A interface com Roteirização é a principal alavanca
        </h2>
        <p className="text-[#666666] text-base">
          Quem monitora a execução tem os dados que quem roteiriza precisa para melhorar
        </p>
      </div>

      {/* Main Content - Flow Diagram */}
      <div className="flex-1 px-10 py-4">
        <div className="flex gap-6 h-full">
          {/* Left Column - Roteirização */}
          <div className="flex-1 bg-[#F5F5F5] rounded-xl p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#1A1A2E] rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1A1A2E]">ROTEIRIZAÇÃO</h3>
                <p className="text-xs text-[#666666]">Planejamento</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="bg-white rounded-lg p-3 border border-[#E0E0E0]">
                <p className="text-sm text-[#333333] font-medium">Gera rotas, parâmetros, tempos médios</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#E0E0E0]">
                <p className="text-sm text-[#333333] font-medium">Ajusta algoritmos e restrições</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#E0E0E0]">
                <p className="text-sm text-[#333333] font-medium">Recebe alertas de risco antecipado</p>
              </div>
            </div>
          </div>

          {/* Center - Arrows */}
          <div className="flex flex-col justify-center items-center w-16">
            <div className="flex flex-col items-center">
              <ArrowLeftRight className="w-7 h-7 text-[#3483FA]" />
              <span className="text-xs text-[#3483FA] font-medium mt-1">Feedback</span>
            </div>
          </div>

          {/* Right Column - Área LM CTM */}
          <div className="flex-1 bg-[#E3F2FD] rounded-xl p-4 border-2 border-[#3483FA]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#3483FA] rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1A1A2E]">ÁREA CTM LM</h3>
                <p className="text-xs text-[#666666]">Execução & Análise</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="bg-white rounded-lg p-3 border border-[#3483FA]">
                <p className="text-sm text-[#333333] font-medium">
                  Reporta: <span className="text-[#3483FA]">% desvio real vs planejado</span> por corredor/SVC
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#3483FA]">
                <p className="text-sm text-[#333333] font-medium">
                  Reporta: rotas com maior <span className="text-[#3483FA]">índice de alertas sistêmicos</span>
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#3483FA]">
                <p className="text-sm text-[#333333] font-medium">
                  Sinaliza: <span className="text-[#3483FA]">padrões de falha</span> correlacionados ao design de rota
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ritual Section */}
      <div className="px-10 py-4 shrink-0">
        <div className="grid grid-cols-2 gap-6">
          {/* Ritual Proposto */}
          <div className="bg-[#FFF8E1] rounded-xl p-4 border border-[#FFE600]">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-[#FF9800]" />
              <h4 className="font-bold text-[#1A1A2E] text-base">RITUAL PROPOSTO</h4>
            </div>
            <ul className="space-y-2 text-sm text-[#333333]">
              <li className="flex items-start gap-2">
                <span className="text-[#FF9800]">•</span>
                <span>Reunião quinzenal: CTM LM + Roteirização</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF9800]">•</span>
                <span>Pauta: top 5 desvios de rota com causa raiz</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF9800]">•</span>
                <span>Entrega: ajuste de parâmetros ou flag de investigação</span>
              </li>
            </ul>
          </div>

          {/* Impacto Esperado */}
          <div className="bg-[#E8F5E9] rounded-xl p-4 border border-[#00A650]">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-[#00A650]" />
              <h4 className="font-bold text-[#1A1A2E] text-base">IMPACTO ESPERADO</h4>
            </div>
            <p className="text-sm text-[#333333]">
              <span className="font-medium">Redução de rotas cronicamente problemáticas</span> via feedback loop entre execução e planejamento.
            </p>
            <div className="mt-3 flex items-center gap-2 text-sm text-[#00A650]">
              <CheckCircle className="w-4 h-4" />
              <span className="font-medium">Hoje esse feedback loop não existe formalmente</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-10 py-3 bg-[#1A1A2E] shrink-0">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#FFE600]" />
          <p className="text-white/80 text-sm">
            A área proposta cria essa ponte pela primeira vez entre execução e planejamento.
          </p>
        </div>
      </div>
    </div>
  )
}
