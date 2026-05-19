import { Check, X, ArrowRight, Smartphone, ShoppingBag, BarChart3, ShieldCheck, Zap, Headphones, Gem, Plus, Settings } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

function App() {
  return (
    <div className="min-h-screen bg-nexa-black text-nexa-light font-sans selection:bg-[#9333ea] selection:text-white overflow-x-hidden">
      
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-nexa-black/90 backdrop-blur-xl border-b border-[#9333ea]/20 shadow-lg">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img 
              src="/nexa.jpg" 
              alt="Nexa Logo" 
              className="w-10 h-10 rounded-full object-cover border-2 border-[#9333ea] animate-pulse-soft"
            />
            <span className="text-lg md:text-xl font-bold tracking-wider text-white">
              NEXA DIGITAL
            </span>
          </div>
          <a href="#planos" className="hidden sm:inline-flex items-center justify-center px-6 py-2 bg-[#9333ea] hover:bg-white hover:text-black border border-[#9333ea] rounded-full transition-all text-sm font-bold text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]">
            Ver Proposta
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 md:pt-40 md:pb-24 overflow-hidden flex items-center min-h-[85vh]">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#9333ea]/20 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/4 animate-float"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#9333ea]/10 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2 animate-pulse-soft"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center animate-float" style={{ animationDuration: '6s' }}>
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-4 md:mb-6 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-[#9333ea]/50 bg-[#9333ea]/10 shadow-[0_0_20px_rgba(147,51,234,0.3)] animate-glow">
              <Gem className="w-3 h-3 md:w-4 md:h-4 text-[#9333ea]" />
              <span className="text-[#9333ea] text-[10px] md:text-sm font-extrabold tracking-widest uppercase">
                Proposta Comercial
              </span>
            </div>
            
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 md:mb-8 leading-[1.1] text-white">
              Sua Joalheria Digital, <br className="hidden sm:block" />
              <span className="text-[#9333ea] drop-shadow-[0_0_15px_rgba(147,51,234,0.5)]">
                Vendendo 24h por Dia
              </span>
            </h1>
            
            <p className="text-sm md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed px-2 font-medium">
              Um sistema automático focado em conversão para que a <strong className="text-white">Mariá Semijoias</strong> escale vendas e reduza o tempo de atendimento.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 px-4 w-full sm:w-auto">
              <a href="#planos" className="w-full sm:w-auto px-6 py-3.5 md:px-10 md:py-5 bg-[#9333ea] text-white font-extrabold rounded-full hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 animate-glow text-sm md:text-lg">
                Analisar Proposta <ArrowRight className="w-5 h-5 md:w-6 md:h-6 animate-pulse-soft" />
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* Benefícios */}
      <section className="py-12 md:py-24 bg-nexa-black relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-[#9333ea]/10 blur-[100px] rounded-full pointer-events-none animate-pulse-soft"></div>
        <div className="container mx-auto px-3 md:px-6 relative z-10">
          <div className="mb-8 md:mb-16 text-center">
            <h2 className="text-2xl md:text-5xl font-bold mb-2 md:mb-4 text-white">Funcionalidades de Elite</h2>
            <p className="text-gray-400 text-xs md:text-base">Tudo pensado para o universo das semijoias.</p>
          </div>

          {/* Grid Beneficios - 2 colunas Mobile */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
            {[
              { icon: <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" />, title: "Loja 24/7", desc: "Compram a qualquer hora." },
              { icon: <Smartphone className="w-5 h-5 md:w-6 md:h-6" />, title: "Responsivo", desc: "Perfeito no celular." },
              { icon: <ShieldCheck className="w-5 h-5 md:w-6 md:h-6" />, title: "Segurança", desc: "PIX e Cartão seguros." },
              { icon: <Zap className="w-5 h-5 md:w-6 md:h-6" />, title: "Conversão", desc: "Foco livre de abas inúteis." },
              { icon: <BarChart3 className="w-5 h-5 md:w-6 md:h-6" />, title: "Controle", desc: "Painel simples e amigável." },
              { icon: <Headphones className="w-5 h-5 md:w-6 md:h-6" />, title: "WhatsApp", desc: "Dúvidas tiradas na hora." },
            ].map((item, i) => (
              <div 
                key={i}
                className="bg-nexa-dark border border-white/5 p-4 md:p-8 rounded-2xl hover:border-[#9333ea]/50 transition-all duration-300 group flex flex-col md:flex-row gap-3 hover:bg-nexa-black shadow-md hover:shadow-[0_0_15px_rgba(147,51,234,0.1)] items-center md:items-start text-center md:text-left"
              >
                <div className="shrink-0 p-3 bg-[#9333ea]/10 rounded-xl text-[#9333ea] group-hover:bg-[#9333ea] group-hover:text-white transition-all flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xs md:text-xl font-bold mb-1 md:mb-2 text-white">{item.title}</h3>
                  <p className="text-gray-400 text-[10px] md:text-sm leading-tight md:leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos Pricing */}
      <section id="planos" className="py-16 md:py-24 relative overflow-hidden bg-nexa-dark border-y border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#9333ea]/10 blur-[150px] rounded-full pointer-events-none animate-pulse-soft" style={{ animationDuration: '8s' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-[#9333ea] text-white font-extrabold text-xs md:text-sm mb-4 uppercase tracking-widest shadow-[0_0_10px_rgba(147,51,234,0.4)]">
              Valores Oficiais
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">Investimento</h2>
            <p className="text-gray-400 max-w-xl mx-auto text-xs md:text-lg px-2">
              A base do seu ativo digital. Escolha a estrutura ideal.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 max-w-5xl mx-auto items-stretch">
            
            {/* Plano Essencial */}
            <div className="bg-nexa-black border border-white/5 p-6 md:p-10 rounded-3xl flex flex-col h-full hover:border-[#9333ea]/30 transition-all">
              <h3 className="text-xl md:text-3xl font-bold text-white mb-2">Plano Essencial</h3>
              <p className="text-gray-400 mb-6 text-xs md:text-base min-h-[40px]">Estrutura sólida para dar o start nas vendas online com aparência de grife.</p>
              
              <div className="mb-6">
                <span className="text-3xl md:text-5xl font-black text-white">R$ 3.000</span>
              </div>
              
              <a href="https://wa.me/5518981784826?text=Olá, quero fechar o Plano Essencial para a Mariá!" target="_blank" rel="noreferrer" className="w-full py-3.5 md:py-4 rounded-full border-2 border-[#9333ea] text-[#9333ea] hover:bg-[#9333ea] hover:text-white font-extrabold transition-all text-center mb-8 text-sm md:text-base">
                Iniciar com Essencial
              </a>
              
              <div className="space-y-3 flex-grow">
                {[
                  "Loja virtual profissional completíssima",
                  "Catálogo estendido com Carrinho",
                  "Pagamentos online diretamente no site",
                  "Painel da gerência",
                  "Integração rápida ao WhatsApp",
                  "Design Responsivo p/ Celular e Web",
                  "Até 100 Produtos incluídos (*)",
                  "Domínio 1º ano grátis (.com.br)",
                  "Site final no ar no servidor",
                  "E-mail profissional"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-[#9333ea] shrink-0" />
                    <span className="text-xs md:text-base text-gray-300 font-medium leading-tight">{feature}</span>
                  </div>
                ))}
                
                <div className="pt-4 mt-6 border-t border-white/10">
                  <div className="flex items-start gap-3 opacity-60">
                    <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span className="text-xs text-gray-500 line-through leading-tight">Painel com Gestão de Estoque (Recomendamos Excel no Essencial)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Plano Completo */}
            <div className="bg-nexa-black border-2 border-[#9333ea] p-6 md:p-10 rounded-3xl flex flex-col relative shadow-[0_0_30px_rgba(147,51,234,0.3)] animate-float lg:-translate-y-2 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#9333ea] text-white px-5 py-1.5 rounded-full text-[10px] md:text-sm font-black tracking-widest uppercase whitespace-nowrap shadow-md">
                Recomendação Master
              </div>
              <h3 className="text-xl md:text-3xl font-extrabold text-[#9333ea] mb-2">Plano Completo</h3>
              <p className="text-gray-300 mb-6 text-xs md:text-base min-h-[40px]">Gerenciamento cego impecável. Plataforma auto-gerenciada e eficiente.</p>
              
              <div className="mb-6">
                <span className="text-3xl md:text-5xl font-black text-white">R$ 4.000</span>
              </div>
              
              <a href="https://wa.me/5518981784826?text=Olá, quero fechar o Plano Completo para a Mariá!" target="_blank" rel="noreferrer" className="w-full py-3.5 md:py-4 rounded-full bg-[#9333ea] text-white hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] text-sm md:text-base font-extrabold transition-all duration-300 text-center mb-8">
                Garantir O Plano Completo
              </a>
              
              <div className="space-y-3 flex-grow">
                {[
                  "Tudo que tem no plano Essencial",
                  "Categorias e Filtros Dinâmicos",
                  "Ecossistema completo de Checkout",
                  "Painel Administrativo Privativo",
                  "Layout Premium Focado em Retenção",
                  "Otimização SEO para o Google",
                  "100 primeiros produtos inclusos",
                  "Brindes totais (Domínio, E-mail, Hospedagem)"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-[#9333ea] shrink-0" />
                    <span className="text-xs md:text-base font-bold text-white leading-tight">{feature}</span>
                  </div>
                ))}
                
                <div className="p-4 mt-6 bg-[#9333ea]/10 border border-[#9333ea]/30 rounded-2xl relative shadow-[0_0_15px_rgba(147,51,234,0.1)] transition-transform hover:scale-[1.02]">
                  <div className="flex items-start gap-3">
                    <div className="bg-[#9333ea] rounded-full p-2 mt-0.5 shrink-0 shadow-[0_0_15px_rgba(147,51,234,0.5)] animate-glow">
                      <Check className="w-3 h-3 text-white stroke-[4px]" />
                    </div>
                    <div>
                      <span className="text-xs md:text-sm font-black text-[#9333ea] block mb-1 uppercase">Estoque Inteligente Automático</span>
                      <span className="text-[10px] md:text-xs text-gray-300 leading-snug block font-medium">
                        O software remove peças vendidas do catálogo instantaneamente. Evite furos de inventário e vendas que você não pode entregar!
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
          
          <div className="text-center mt-10 max-w-3xl mx-auto px-4">
            <p className="text-[10px] md:text-xs bg-nexa-black border border-white/10 p-4 rounded-xl text-gray-400">
              <strong className="text-white">*Produtos:</strong> O lote inicial cobre inserção básica das peças enviadas (sem correção de luz/fundo fotográfico). Tratamento vip de imagens disponível à parte.
            </p>
          </div>
        </div>
      </section>

      {/* Extras - Grid 2 colunas no Mobile tambem, ou empilhado com padding menor */}
      <section className="py-12 md:py-24 bg-nexa-black">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
            
            <div className="flex flex-col">
              <h3 className="text-2xl md:text-3xl font-black mb-6 flex items-center gap-3 text-white">
                <span className="bg-[#9333ea]/20 border border-[#9333ea] p-2 rounded-xl text-[#9333ea]">
                   <Plus className="w-5 h-5 md:w-6 md:h-6" />
                </span> Extensões
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 flex-grow">
                <div className="bg-nexa-dark p-5 md:p-8 rounded-2xl border border-white/5 hover:border-[#9333ea] animate-float">
                  <h4 className="text-base md:text-xl font-bold text-white mb-2">Lote Adicional</h4>
                  <p className="text-gray-400 text-xs md:text-sm mb-4">Caso prefira enviar mais que 100 produtos base.</p>
                  <div className="flex justify-between items-center border-t border-white/10 pt-4">
                    <span className="px-3 py-1.5 bg-white/5 rounded-lg text-xs font-bold text-[#9333ea] whitespace-nowrap">+100 peças</span>
                    <span className="text-xl md:text-2xl font-black text-white">R$ 350</span>
                  </div>
                </div>
                
                <div className="bg-nexa-dark p-5 md:p-8 rounded-2xl border border-white/5 hover:border-[#9333ea] animate-float" style={{ animationDelay: '0.5s' }}>
                  <h4 className="text-base md:text-xl font-bold text-white mb-2">Edição Joalheira</h4>
                  <p className="text-xs md:text-sm text-gray-400 mb-4">
                    Tratamento refinado visual em ensaios fotográficos.
                  </p>
                  <div className="inline-block px-3 py-1.5 border border-white/20 rounded-lg text-[10px] md:text-xs font-bold text-white">
                    VALORES SOB CONSULTA
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col mt-4 lg:mt-0">
              <h3 className="text-2xl md:text-3xl font-black mb-6 flex items-center gap-3 text-white">
                <span className="bg-[#9333ea]/20 border border-[#9333ea] p-2 rounded-xl text-[#9333ea]">
                   <Settings className="w-5 h-5 md:w-6 md:h-6" />
                </span> Blindagem
              </h3>
              <div className="bg-nexa-dark p-6 md:p-10 rounded-3xl border border-[#9333ea]/20 h-full relative overflow-hidden group hover:border-[#9333ea] shadow-[0_0_15px_rgba(147,51,234,0.1)]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#9333ea]/10 rounded-bl-full group-hover:bg-[#9333ea]/20 transition-all duration-700"></div>
                <div className="inline-block px-3 py-1 bg-white border border-white rounded-full text-[10px] font-black text-black mb-5 uppercase tracking-wider">
                  Suporte Opcional
                </div>
                <h4 className="text-xl md:text-3xl font-black text-white mb-3">Manutenção Técnica Exclusiva</h4>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl md:text-5xl font-black text-[#9333ea]">R$ 180</span>
                  <span className="text-sm md:text-lg text-gray-400 font-bold uppercase">/mês</span>
                </div>
                <p className="text-xs md:text-sm text-gray-300 mb-6 relative z-10 leading-relaxed font-medium">
                  Monitoramento contínuo da estabilidade do seu site. Equipe técnica agindo rápido em manutenções e correções de retífica sem demora ou custos avulsos extras.
                </p>
                <ul className="space-y-3 text-xs md:text-sm text-white font-bold relative z-10">
                  <li className="flex items-center gap-2 md:gap-3"><Check className="w-5 h-5 text-[#9333ea]" /> Equipe tática p/ correções</li>
                  <li className="flex items-center gap-2 md:gap-3"><Check className="w-5 h-5 text-[#9333ea]" /> Estabilidade assegurada</li>
                  <li className="flex items-center gap-2 md:gap-3"><Check className="w-5 h-5 text-[#9333ea]" /> Fila vip de prioridade Nexa</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 md:py-24 text-center border-t border-white/5 relative overflow-hidden bg-nexa-black">
        <div className="container mx-auto px-4 relative z-10 animate-float" style={{ animationDuration: '7s' }}>
          <div className="bg-nexa-dark border border-[#9333ea]/30 rounded-3xl p-6 md:p-12 max-w-4xl mx-auto shadow-[0_0_40px_rgba(147,51,234,0.15)] relative overflow-hidden">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-white leading-tight">Pronta para ver as vendas <br/> <span className="text-[#9333ea] uppercase tracking-widest text-2xl md:text-5xl">Decolarem?</span></h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto text-xs md:text-base font-medium">Aguardando seu sinal verde para colocarmos o site impecável no ar!</p>
            <a href="https://wa.me/5518981784826?text=Olá, quero seguir com a proposta!" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 md:px-12 py-4 md:py-5 bg-white text-black text-sm md:text-lg font-black uppercase rounded-full transition-all hover:bg-[#9333ea] hover:text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              <FaWhatsapp className="w-6 h-6 md:w-7 md:h-7" /> ASSINAR COM NEXA
            </a>
          </div>
          
          <div className="mt-12 md:mt-16 pt-6 flex justify-center items-center gap-2 text-[10px] md:text-sm text-gray-500 max-w-5xl mx-auto px-4 font-bold tracking-wide">
             <img src="/nexa.jpg" alt="Logo Nexa" className="w-5 h-5 md:w-6 md:h-6 rounded-full grayscale opacity-70" />
             <span>Nexa Digital © 2026. Proposta Confidencial.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
