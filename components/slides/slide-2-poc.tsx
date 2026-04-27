import { TrendingUp, Package, CheckCircle2 } from "lucide-react"

export default function Slide2POC() {
  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-12 pt-10 pb-6">
        <div className="flex items-center gap-2 text-[#3483FA] text-sm font-medium mb-3">
          <TrendingUp className="w-4 h-4" />
          <span>O Ponto de Partida</span>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          Os primeiros 8 dias do POC já nos dão um sinal claro
        </h2>
        <p className="text-[#666666] text-lg">
          A delegação aos MLPs não prejudica o DS, e pode melhorá-lo
        </p>
      </div>

      {/* Main Content - 3 Cards */}
      <div className="flex-1 px-12 pb-6">
        <div className="grid grid-cols-3 gap-6 h-full">
          {/* Card A - BAU */}
          <div className="bg-[#F5F5F5] rounded-xl p-6 flex flex-col border-2 border-[#DDDDDD]">
            <div className="flex items-center justify-between mb-4">
              <span className="bg-[#666666] text-white text-xs font-bold px-3 py-1 rounded-full">
                GRUPO A
              </span>
              <span className="text-[#666666] text-sm">BAU</span>
            </div>
            <h3 className="text-lg font-semibold text-[#333333] mb-2">MELI monitora</h3>
            <div className="flex-1 flex flex-col justify-center">
              <div className="text-center py-6">
                <p className="text-5xl font-bold text-[#333333]">97.2%</p>
                <p className="text-sm text-[#666666] mt-1">DS (Delivery Success)</p>
              </div>
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">vs Baseline</span>
                  <span className="text-[#00A650] font-semibold">+0.83pp</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">Pacotes</span>
                  <span className="text-[#333333] font-medium">294.7k</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card B - MLP sem capacitação */}
          <div className="bg-[#FFF8E1] rounded-xl p-6 flex flex-col border-2 border-[#FFE600]">
            <div className="flex items-center justify-between mb-4">
              <span className="bg-[#FFE600] text-[#1A1A2E] text-xs font-bold px-3 py-1 rounded-full">
                GRUPO B
              </span>
              <span className="text-[#666666] text-sm">MLP</span>
            </div>
            <h3 className="text-lg font-semibold text-[#333333] mb-2">Sem capacitação</h3>
            <div className="flex-1 flex flex-col justify-center">
              <div className="text-center py-6">
                <p className="text-5xl font-bold text-[#333333]">97.4%</p>
                <p className="text-sm text-[#666666] mt-1">DS (Delivery Success)</p>
              </div>
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">vs Grupo A</span>
                  <span className="text-[#00A650] font-semibold">+0.20pp</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">vs Baseline</span>
                  <span className="text-[#00A650] font-semibold">+0.54pp</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">Pacotes</span>
                  <span className="text-[#333333] font-medium">340.8k</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card C - MLP+ com capacitação */}
          <div className="bg-[#E8F5E9] rounded-xl p-6 flex flex-col border-2 border-[#00A650]">
            <div className="flex items-center justify-between mb-4">
              <span className="bg-[#00A650] text-white text-xs font-bold px-3 py-1 rounded-full">
                GRUPO C
              </span>
              <span className="text-[#666666] text-sm">MLP+</span>
            </div>
            <h3 className="text-lg font-semibold text-[#333333] mb-2">Com capacitação</h3>
            <div className="flex-1 flex flex-col justify-center">
              <div className="text-center py-6">
                <p className="text-5xl font-bold text-[#00A650]">97.5%</p>
                <p className="text-sm text-[#666666] mt-1">DS (Delivery Success)</p>
              </div>
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">vs Grupo A</span>
                  <span className="text-[#00A650] font-semibold">+0.30pp</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">vs Baseline</span>
                  <span className="text-[#00A650] font-semibold">+0.43pp</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">Pacotes</span>
                  <span className="text-[#333333] font-medium">343.7k</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer - Insights */}
      <div className="px-12 py-5 bg-[#1A1A2E]">
        <div className="flex items-start gap-8">
          <div className="flex items-center gap-2 text-[#FFE600] text-sm shrink-0">
            <Package className="w-4 h-4" />
            <span className="font-medium">MLB – Brasil | Semanas 06/04 – 14/04</span>
          </div>
          <div className="flex gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#00A650]" />
              <span>MLPs com ferramentas superam BAU em +0.30pp</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#00A650]" />
              <span>Volume MLP é 16% maior que BAU</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
