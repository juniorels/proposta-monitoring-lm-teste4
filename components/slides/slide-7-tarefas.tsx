import { XCircle, ArrowRight, Check, Sparkles, ListTodo } from "lucide-react"

export default function Slide7Tarefas() {
  return (
    <div className="w-full h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-12 pt-8 pb-4">
        <div className="flex items-center gap-2 text-[#3483FA] text-sm font-medium mb-3">
          <ListTodo className="w-4 h-4" />
          <span>Tarefas — Apagar | Delegar | Manter | Transformar</span>
        </div>
        <h2 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          O que a CTM faz hoje e o que fará amanhã
        </h2>
        <p className="text-[#666666] text-lg">
          A transição é gradual, mas o destino é claro
        </p>
      </div>

      {/* Main Content - 4 Columns */}
      <div className="flex-1 px-12 py-4">
        <div className="grid grid-cols-4 gap-4 h-full">
          {/* APAGAR */}
          <div className="bg-[#FFEBEE] rounded-xl p-5 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#F44336] rounded-lg flex items-center justify-center">
                <XCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-[#F44336] text-sm">APAGAR</h3>
                <p className="text-xs text-[#666666]">CTM para de fazer</p>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div className="bg-white rounded-lg p-3 border border-[#FFCDD2]">
                <p className="text-sm text-[#333333]">Push direto a drivers</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#FFCDD2]">
                <p className="text-sm text-[#333333]">Gestão de alertas individuais de rota</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#FFCDD2]">
                <p className="text-sm text-[#333333]">Rotinas operacionais de WhatsApp para MLP/drivers</p>
              </div>
            </div>
          </div>

          {/* DELEGAR */}
          <div className="bg-[#FFF8E1] rounded-xl p-5 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#FFB300] rounded-lg flex items-center justify-center">
                <ArrowRight className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-[#FFB300] text-sm">DELEGAR</h3>
                <p className="text-xs text-[#666666]">CTM passa para MLP</p>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div className="bg-white rounded-lg p-3 border border-[#FFE082]">
                <p className="text-sm text-[#333333]">Monitoreo rutas LM <span className="text-xs text-[#ff5e00]">(já em POC)</span></p>
                <p className="text-sm text-[#333333]">Coletas Places</p>
                <p className="text-sm text-[#333333]">PNR</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#FFE082]">
                <p className="text-sm text-[#333333]">Gestão comentários em rota</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#FFE082]">
                <p className="text-sm text-[#333333]">Alertas: Veíc. inativos, entregas demoradas, sacas DC/NEx</p>
              </div>
            </div>
          </div>

          {/* MANTER */}
          <div className="bg-[#E8F5E9] rounded-xl p-5 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#00A650] rounded-lg flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-[#00A650] text-sm">MANTER</h3>
                <p className="text-xs text-[#666666]">ONE OPS retém</p>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div className="bg-white rounded-lg p-3 border border-[#A5D6A7]">
                <p className="text-sm text-[#333333] font-medium">Tarefas críticas:</p>
                <ul className="text-xs text-[#666666] mt-1 space-y-1">
                  <li>• RTS</li>
                  <li>• Sinistros</li>
                  <li>• Ambulâncias</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#A5D6A7]">
                <p className="text-sm text-[#333333]">Gestão Meli EXTRA</p>
              </div>
            </div>
          </div>

          {/* TRANSFORMAR */}
          <div className="bg-[#E3F2FD] rounded-xl p-5 flex flex-col border-2 border-[#3483FA]">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#3483FA] rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-[#3483FA] text-sm">TRANSFORMAR</h3>
                <p className="text-xs text-[#666666]">CTM eleva o nível</p>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div className="bg-white rounded-lg p-3 border border-[#90CAF9]">
                <p className="text-sm text-[#333333]">Análise de dados LM → <span className="font-medium text-[#3483FA]">Scorecard MLP</span></p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#90CAF9]">
                <p className="text-sm text-[#333333]">Relatório semanal de risco → <span className="font-medium text-[#3483FA]">Input p/ Roteirização</span></p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-[#90CAF9]">
                <p className="text-sm text-[#333333]"><span className="font-medium text-[#3483FA]">Dashboard end-to-end</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-12 py-4 bg-[#F5F5F5] border-t border-[#E0E0E0]">
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#00A650]" />
            <span className="text-[#666666]"><span className="font-medium text-[#333333]">Manter:</span> tarefas críticas mapeadas no POC</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#3483FA]" />
            <span className="text-[#666666]"><span className="font-medium text-[#333333]">Transformar:</span> coração da nova área</span>
          </div>
        </div>
      </div>
    </div>
  )
}
