import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  MapPin, 
  Menu,
  X,
  ChevronDown,
  Store,
  Truck,
  Droplet,
  Sprout,
  Factory,
  Briefcase,
  ShoppingCart,
  Instagram,
  Linkedin,
  Globe,
  Search,
  Compass,
  ShieldCheck,
  Zap,
  RefreshCw
} from 'lucide-react';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const STAGGER = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0f0f0e] shadow-md py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="flex-shrink-0">
            <img src="/logonegativoAsset 1.svg" alt="TNDV GROUP" className="h-16 md:h-20 w-auto" />
          </a>

          <div className="hidden md:flex gap-8 items-center">
            <a href="#home" className={`text-sm font-semibold tracking-wide transition-colors ${isScrolled ? 'text-white hover:text-[#984200]' : 'text-white hover:text-[#984200]'}`}>Home</a>
            <a href="#sobre" className={`text-sm font-semibold tracking-wide transition-colors ${isScrolled ? 'text-white hover:text-[#984200]' : 'text-white hover:text-[#984200]'}`}>Sobre a Empresa</a>
            <a href="#especialidades" className={`text-sm font-semibold tracking-wide transition-colors ${isScrolled ? 'text-white hover:text-[#984200]' : 'text-white hover:text-[#984200]'}`}>Especialidades</a>
            <a href="#solucoes" className={`text-sm font-semibold tracking-wide transition-colors ${isScrolled ? 'text-white hover:text-[#984200]' : 'text-white hover:text-[#984200]'}`}>Soluções</a>
            <a href="#nacional" className={`text-sm font-semibold tracking-wide transition-colors ${isScrolled ? 'text-white hover:text-[#984200]' : 'text-white hover:text-[#984200]'}`}>Presença Nacional</a>
            <a href="#metodologia" className={`text-sm font-semibold tracking-wide transition-colors ${isScrolled ? 'text-white hover:text-[#984200]' : 'text-white hover:text-[#984200]'}`}>Metodologia</a>
          </div>

          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="text-white w-6 h-6" /> : <Menu className="text-white w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-[#0f0f0e] border-t border-white/10 overflow-hidden"
            >
              <div className="flex flex-col px-6 py-4 gap-4 pb-8">
                <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-white font-semibold flex items-center justify-between py-2">Home <ArrowRight className="w-4 h-4 text-[#984200]"/></a>
                <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="text-white font-semibold flex items-center justify-between py-2">Sobre a Empresa <ArrowRight className="w-4 h-4 text-[#984200]"/></a>
                <a href="#especialidades" onClick={() => setMobileMenuOpen(false)} className="text-white font-semibold flex items-center justify-between py-2">Especialidades <ArrowRight className="w-4 h-4 text-[#984200]"/></a>
                <a href="#solucoes" onClick={() => setMobileMenuOpen(false)} className="text-white font-semibold flex items-center justify-between py-2">Soluções <ArrowRight className="w-4 h-4 text-[#984200]"/></a>
                <a href="#nacional" onClick={() => setMobileMenuOpen(false)} className="text-white font-semibold flex items-center justify-between py-2">Presença Nacional <ArrowRight className="w-4 h-4 text-[#984200]"/></a>
                <a href="#metodologia" onClick={() => setMobileMenuOpen(false)} className="text-white font-semibold flex items-center justify-between py-2">Metodologia <ArrowRight className="w-4 h-4 text-[#984200]"/></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[100svh] flex items-center bg-[#0f0f0e] pt-24 pb-16">
        <div className="absolute inset-0 overflow-hidden">
           <video 
             autoPlay 
             loop 
             muted 
             playsInline 
             className="absolute inset-0 w-full h-full object-cover object-center"
           >
             <source src="/BANNER HERO TDNV.mp4" type="video/mp4" />
           </video>
           <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0e]/95 via-[#0f0f0e]/80 to-[#0f0f0e]/50" />
           {/* Abstract dark vibe */}
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#984200 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
           <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#984200]/20 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-12 w-full mt-10 md:mt-0">
          <motion.div 
            initial="hidden" animate="visible" variants={STAGGER}
            className="max-w-4xl"
          >
            <motion.h1 variants={FADE_UP} className="text-5xl sm:text-7xl md:text-8xl font-heading font-bold leading-[1.1] mb-4 sm:mb-6 text-white drop-shadow-xl tracking-tight break-words">
              TNDV GROUP
            </motion.h1>
            
            <motion.h2 variants={FADE_UP} className="text-2xl sm:text-3xl md:text-4xl text-white drop-shadow-lg font-medium mb-6 sm:mb-8 leading-snug">
              Transformando gestão tributária em vantagem competitiva.
            </motion.h2>

            <motion.p variants={FADE_UP} className="text-base sm:text-lg md:text-xl text-gray-200 drop-shadow font-light mb-10 sm:mb-12 max-w-3xl leading-relaxed">
              Escritório especializado em planejamento tributário estratégico, com mais de 20 anos de atuação no cenário tributário brasileiro. Combinamos expertise técnica, visão analítica e uma abordagem verdadeiramente personalizada para entregar soluções que vão além da conformidade fiscal — geramos valor real para o negócio.
            </motion.p>
            
            <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#984200] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0f0f0e] transition-colors flex items-center justify-center gap-2 group shadow-xl">
                Conheça nossas soluções
                <ArrowRight className="w-5 h-5 md:group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Sobre a Empresa */}
      <section id="sobre" className="py-24 bg-white relative">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h4 className="text-[#984200] text-sm font-bold tracking-widest uppercase mb-4">Sobre a Empresa</h4>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-[#0f0f0e] mb-8 leading-tight">
                A TNDV GROUP
              </h2>
            </div>
            
            <div className="space-y-6 text-xl text-[#585F69] font-light leading-relaxed">
              <p>
                Nosso foco está em identificar oportunidades de recuperação de tributos que frequentemente passam despercebidas nas rotinas das empresas, transformando essas descobertas em resultados concretos e mensuráveis.
              </p>
              <p>
                Ao escolher a TNDV GROUP, sua empresa conta com uma consultoria que fortalece decisões estratégicas, otimiza a estrutura tributária e impulsiona o crescimento com segurança e inteligência fiscal.
              </p>
            </div>
            
          </div>
        </div>
      </section>

      {/* Segmentos Atendidos */}
      <section id="especialidades" className="py-24 bg-[#F8F9FA] relative">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h4 className="text-[#984200] text-sm font-bold tracking-widest uppercase mb-4">Conheça as áreas</h4>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#0f0f0e] max-w-4xl mx-auto leading-tight">
              Onde somos especialistas
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShoppingCart, title: 'Supermercados e Distribuidores Alimentícios' },
              { icon: Truck, title: 'Transportadoras e Postos de Combustíveis' },
              { icon: Droplet, title: 'Usinas e Distribuidores de Combustível' },
              { icon: Sprout, title: 'Agronegócio' },
              { icon: Factory, title: 'Indústrias' },
              { icon: Briefcase, title: 'Prestadores de Serviço' },
              { icon: Store, title: 'Comércio' },
            ].map((segment, idx) => (
              <motion.div 
                key={idx} 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group flex flex-col items-start"
              >
                <div className="w-14 h-14 bg-[#0f0f0e]/5 rounded-xl flex items-center justify-center text-[#984200] mb-6 group-hover:bg-[#984200] group-hover:text-white transition-colors duration-300">
                  <segment.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#0f0f0e] flex-grow group-hover:text-[#984200] transition-colors">{segment.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="solucoes" className="py-24 bg-[#0f0f0e] text-white">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          
          <div className="mb-16">
            <h4 className="text-[#984200] text-sm font-bold tracking-widest uppercase mb-4">Conheça as áreas</h4>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">Nossas Soluções</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[
               "Planejamento tributário",
               "Transação tributária",
               "Recuperação de IRPJ/CSLL",
               "Parcelamento de tributos",
               "Defesa fiscal com ênfase em provas robustas",
               "Obtenção de regimes especiais tributários",
               "Operacionalização de créditos tributários judiciais",
               "Revisão preventiva",
               "Recuperação de tributos federais e estaduais",
               "Constituição de Holding",
               "Ações Coletivas"
             ].map((service, i) => (
                <div key={i} className="flex items-center gap-4 p-6 rounded-2xl bg-[#984200]/5 border border-[#984200]/30 hover:border-[#984200] hover:bg-[#984200]/15 transition-all duration-300 group cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(152,66,0,0.2)]">
                   <div className="w-2.5 h-2.5 rounded-full bg-[#984200] group-hover:scale-125 group-hover:shadow-[0_0_8px_rgba(152,66,0,1)] transition-all flex-shrink-0" />
                   <span className="text-lg font-light text-gray-200 group-hover:text-white transition-colors">{service}</span>
                </div>
             ))}
          </div>

        </div>
      </section>

      {/* Presença Nacional */}
      <section id="nacional" className="py-24 bg-[#F8F9FA] relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 lg:order-1 relative h-[400px] flex items-center justify-center">
               <div className="absolute inset-0 opacity-5 border-2 border-dashed border-[#0f0f0e] rounded-full animate-[spin_60s_linear_infinite]" />
               <div className="absolute inset-8 opacity-10 border-2 border-dashed border-[#0f0f0e] rounded-full animate-[spin_40s_linear_infinite_reverse]" />
               
               <div className="flex flex-wrap gap-4 justify-center relative z-10 max-w-sm">
                 {['São José do Rio Preto', 'Itajaí', 'Rio de Janeiro', 'São Paulo', 'Goiânia', 'Brasília'].map((city, idx) => (
                   <motion.div 
                     initial={{ opacity: 0, scale: 0.8 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ delay: idx * 0.1 }}
                     key={city} 
                     className="bg-white text-[#0f0f0e] px-6 py-3 rounded-full font-bold shadow-lg border border-gray-100 flex items-center gap-2"
                   >
                     <MapPin className="text-[#984200] w-4 h-4" /> {city}
                   </motion.div>
                 ))}
               </div>
            </div>

            <div className="order-1 lg:order-2">
              <h4 className="text-[#984200] text-sm font-bold tracking-widest uppercase mb-4">Presença Nacional</h4>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#0f0f0e] mb-8 leading-tight">
                Estar próximo do cliente não é um detalhe. É parte essencial da nossa estratégia.
              </h2>
              <p className="text-xl text-[#585F69] font-light leading-relaxed mb-8">
                Contamos com filiais próprias em cidades estratégicas de todas as regiões do Brasil, garantindo atendimento qualificado, ágil e com acompanhamento contínuo. Cada unidade da TNDV GROUP opera com o mesmo padrão de excelência, agregando soluções tributárias personalizadas independentemente de onde sua empresa esteja.
              </p>
              <div className="inline-flex items-center gap-3 bg-[#984200]/10 text-[#984200] px-6 py-4 rounded-xl font-bold text-lg">
                <ShieldCheck className="w-6 h-6 shrink-0" />
                <span>Capilaridade com padrão único de qualidade.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Metodologia */}
      <section id="metodologia" className="py-24 bg-white">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          
          <div className="text-center mb-16">
            <h4 className="text-[#984200] text-sm font-bold tracking-widest uppercase mb-4">Nossa Metodologia</h4>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#0f0f0e] max-w-3xl mx-auto leading-tight mb-6">
              Do diagnóstico ao resultado
            </h2>
            <p className="text-lg text-[#585F69] max-w-2xl mx-auto font-light">
              Nossa atuação segue uma lógica estruturada e comprovada, desenhada para transformar a complexidade tributária em oportunidade real para o seu negócio.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Minimalist Timeline Line */}
            <div className="hidden lg:block absolute top-[50%] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-200 to-transparent -translate-y-1/2 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
               {[
                 { title: 'Diagnóstico tributário', icon: Search, desc: 'Análise profunda da situação fiscal, identificando inconsistências, riscos e pontos de melhoria.' },
                 { title: 'Mapeamento de oportunidades', icon: Compass, desc: 'Levantamento criterioso de créditos, benefícios e recuperações aplicáveis.' },
                 { title: 'Estruturação jurídica', icon: ShieldCheck, desc: 'Desenho da solução com respaldo legal sólido.' },
                 { title: 'Implementação prática', icon: Zap, desc: 'Execução ágil e orientada a resultados, com clareza em cada ação.' },
                 { title: 'Acompanhamento contínuo', icon: RefreshCw, desc: 'Garantindo a adaptação a novas realidades fiscais.' }
               ].map((step, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 }}
                    className="flex flex-col items-center text-center group bg-white shadow-xl md:shadow-none p-4 rounded-xl"
                  >
                     <div className="w-16 h-16 bg-white border-2 border-gray-100 rounded-2xl flex items-center justify-center text-[#0f0f0e] mb-6 group-hover:border-[#984200] group-hover:text-[#984200] transition-colors relative z-10 shadow-sm shrink-0">
                       <step.icon className="w-7 h-7" />
                       <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#984200] text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                         {idx + 1}
                       </div>
                     </div>
                     <h3 className="text-lg font-bold text-[#0f0f0e] mb-3">{step.title}</h3>
                     <p className="text-sm text-[#585F69] font-light leading-relaxed">{step.desc}</p>
                  </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f0f0e] pt-20 pb-10 text-white border-t border-white/5">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            
            <div className="md:col-span-2">
              <a href="#" className="flex-shrink-0 mb-6 block">
                <img src="/logonegativoAsset 1.svg" alt="TNDV GROUP" className="h-16 md:h-20 w-auto opacity-90" />
              </a>
              <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-md">
                Transformando gestão tributária em vantagem competitiva.
              </p>
              
              <div className="flex items-center gap-4">
                 <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#984200] hover:text-white transition-colors text-gray-300">
                    <Instagram className="w-5 h-5" />
                 </a>
                 <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#984200] hover:text-white transition-colors text-gray-300">
                    <Linkedin className="w-5 h-5" />
                 </a>
                 <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#984200] hover:text-white transition-colors text-gray-300">
                    <Globe className="w-5 h-5" />
                 </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-heading font-bold mb-6 text-xl text-white">Sobre</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#984200] transition-colors">A Empresa</a></li>
                <li><a href="#" className="hover:text-[#984200] transition-colors">Áreas de Atuação</a></li>
                <li><a href="#" className="hover:text-[#984200] transition-colors">Presença Nacional</a></li>
                <li><a href="#" className="hover:text-[#984200] transition-colors">A Metodologia</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-heading font-bold mb-6 text-xl text-white">Contato</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                 <li><a href="#" className="hover:text-[#984200] transition-colors">Fale Conosco</a></li>
                 <li><a href="#" className="hover:text-[#984200] transition-colors">Nossas Unidades</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} TNDV GROUP | Transformando gestão tributária em vantagem competitiva.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
