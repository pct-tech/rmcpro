import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { getResultProfile, offerData } from "@/lib/quizData";
import { CheckCircle2, Star, TrendingUp, Shield, Zap, ChevronRight } from "lucide-react";
import type { QuizResult, Transformation } from "@/lib/quizData";

function BeforeAfterSlider({ transformation }: { transformation: Transformation }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-card border border-border rounded-lg cursor-col-resize"
      onMouseMove={handleMouseMove}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        const rect = e.currentTarget.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const percentage = (x / rect.width) * 100;
        setSliderPosition(Math.max(0, Math.min(100, percentage)));
      }}
    >
      {/* After Image - Background */}
      <div className="w-full">
        <img
          src={transformation.afterImage}
          alt="Depois"
          className="w-full h-auto block"
        />
      </div>

      {/* Before Image - Overlay */}
      <div
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={transformation.beforeImage}
          alt="Antes"
          className="w-screen h-auto block"
          style={{ width: `${100 * (100 / sliderPosition)}%` }}
        />
      </div>

      {/* Slider Handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize transition-all"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
          <ChevronRight className="w-4 h-4 text-black" />
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded text-sm font-semibold">
        ANTES
      </div>
      <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded text-sm font-semibold">
        DEPOIS
      </div>
    </div>
  );
}

export default function Resultado() {
  const [result, setResult] = useState<QuizResult | null>(null);
  const [leadData, setLeadData] = useState<any>(null);

  useEffect(() => {
    const answersStr = sessionStorage.getItem('quizAnswers');
    const leadStr = sessionStorage.getItem('leadData');

    if (answersStr) {
      const answers = JSON.parse(answersStr);
      const calculatedResult = getResultProfile(answers);
      setResult(calculatedResult);
    }

    if (leadStr) {
      setLeadData(JSON.parse(leadStr));
    }
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando resultado...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header com Resultado */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-10" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-sm">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Resultado da Análise
              </span>
            </div>

            {leadData && (
              <p className="text-lg text-muted-foreground">
                Olá, <span className="text-foreground font-semibold">{leadData.name}</span>!
              </p>
            )}

            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              {result.profile}
            </h1>

            <div className="bg-card border border-border p-8 text-left space-y-6">
              <div>
                <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6" />
                  Por que você não viu resultados até agora
                </h3>
                <p className="text-lg text-foreground leading-relaxed">
                  {result.profileDescription}
                </p>
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  A solução para o seu perfil
                </h3>
                <p className="text-lg text-foreground leading-relaxed">
                  {result.solution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformações com Slider */}
      <section className="py-20 bg-card">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl text-center mb-12 font-black">
              Transformações <span className="text-primary">Reais</span>
            </h2>

            <div className="space-y-16">
              {result.relevantTransformations.map((transformation) => (
                <div key={transformation.id} className="space-y-6">
                  {/* Slider Antes/Depois */}
                  <BeforeAfterSlider transformation={transformation} />

                  {/* Informações da Transformação */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{transformation.name}</h3>
                      <p className="text-muted-foreground mb-4">{transformation.age}</p>
                      <div className="space-y-2">
                        <div className="p-3 bg-background rounded border border-border">
                          <p className="text-sm text-muted-foreground mb-1">ANTES</p>
                          <p className="font-semibold text-foreground">{transformation.beforeDescription}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold mb-2">Resultados em {transformation.duration}</h3>
                      <div className="space-y-2">
                        {transformation.results.map((result, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-3 bg-primary/10 rounded border border-primary/30">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <p className="font-semibold text-foreground">{result}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Oferta */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl mb-4 font-black">
                Garanta Seu <span className="text-primary">Protocolo Personalizado</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Escolha a melhor opção para você
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-card border border-border p-6 text-center opacity-60">
                <p className="text-sm text-muted-foreground mb-2">Consultoria Presencial</p>
                <p className="text-2xl font-bold text-foreground line-through mb-2">
                  {offerData.consultoriaPresencial}
                </p>
                <p className="text-xs text-muted-foreground">Vagas esgotadas</p>
              </div>

              <div className="bg-card border border-border p-6 text-center opacity-60">
                <p className="text-sm text-muted-foreground mb-2">Consultoria Online</p>
                <p className="text-2xl font-bold text-foreground line-through mb-2">
                  {offerData.consultoriaOnline}
                </p>
                <p className="text-xs text-muted-foreground">Lista de espera</p>
              </div>

              <div className="bg-primary/10 border-2 border-primary p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1">
                  RECOMENDADO
                </div>
                <p className="text-sm text-primary font-semibold mb-2 mt-4">Protocolo RaonyPro</p>
                <p className="text-4xl font-bold text-primary mb-1">
                  {offerData.protocoloRaonyPro}
                </p>
                <p className="text-xs text-muted-foreground mb-4">{offerData.paymentType}</p>
                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
                >
                  Começar Agora
                </Button>
              </div>
            </div>

            <div className="bg-card border border-border p-8">
              <h3 className="text-xl font-bold text-center mb-6">
                O que está incluído no Protocolo RaonyPro
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {result.recommendations.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 text-center space-y-6">
              <div className="flex items-center justify-center gap-8 flex-wrap">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Pagamento Seguro</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">4.9/5.0 Avaliação</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">+2.000 Alunos</span>
                </div>
              </div>

              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-12 py-6"
              >
                Garantir Meu Protocolo Agora
              </Button>

              <p className="text-xs text-muted-foreground">
                🔒 Seus dados estão protegidos. Garantia de 7 dias ou seu dinheiro de volta.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
