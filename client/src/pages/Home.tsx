import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Target, Zap } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-analysis.png" 
            alt="Análise Metabólica" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80" />
          <div className="absolute inset-0 grid-overlay opacity-20" />
        </div>

        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent transform -skew-y-2" />

        <div className="container relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-sm transform -skew-x-2">
              <Activity className="w-4 h-4 text-primary skew-x-2" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider skew-x-2">
                Análise Clínica Digital
              </span>
            </div>

            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl leading-tight text-foreground">
              Descubra qual é o seu{" "}
              <span className="text-primary relative inline-block">
                Arquétipo Metabólico
                <svg 
                  className="absolute -bottom-2 left-0 w-full h-3 text-primary/30" 
                  viewBox="0 0 200 10" 
                  preserveAspectRatio="none"
                >
                  <path 
                    d="M0,5 L200,5" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              E por que treinos comuns <span className="text-foreground font-semibold">falham com você</span>
            </p>

            <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto mt-12">
              {[
                { icon: Target, text: 'Protocolo Personalizado' },
                { icon: Activity, text: 'Base de 2.000 Alunos' },
                { icon: Zap, text: 'Resultados em 12 Semanas' }
              ].map((feature, idx) => (
                <div 
                  key={idx}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-primary/5 transform skew-y-2 group-hover:skew-y-0 transition-transform duration-300" />
                  <div className="relative p-6 border border-primary/20 bg-card/50 backdrop-blur-sm">
                    <feature.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <p className="text-sm font-semibold text-foreground">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <Button 
                size="lg"
                onClick={() => setLocation('/quiz')}
                className="text-lg px-12 py-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-primary/20 relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Fazer Análise Gratuita
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
              </Button>
              
              <p className="text-sm text-muted-foreground mt-4">
                ⚡ Análise completa em menos de 3 minutos
              </p>
            </div>

            <div className="pt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-background"
                    />
                  ))}
                </div>
                <span>+2.000 alunos analisados</span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div>
                ⭐ 4.9/5.0 avaliação média
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-card to-transparent transform skew-y-2 origin-bottom-left" />
      </section>

      <section className="relative py-24 bg-card">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-display text-4xl md:text-5xl leading-tight">
                  Não é mais um{" "}
                  <span className="text-primary">quiz genérico</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Este é um sistema de análise baseado em dados reais de mais de 2.000 transformações. 
                  Cada pergunta foi calibrada para identificar exatamente qual protocolo funciona para o seu tipo metabólico.
                </p>
                <div className="space-y-4">
                  {[
                    'Análise comparativa com banco de dados real',
                    'Identificação de padrões de falha em treinos anteriores',
                    'Protocolo adaptado ao seu perfil metabólico único'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/20 border border-primary flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-primary" />
                      </div>
                      <p className="text-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent transform rotate-3" />
                <img 
                  src="/images/body-analysis.png" 
                  alt="Diagrama de Análise Corporal" 
                  className="relative w-full h-auto border border-primary/30 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
