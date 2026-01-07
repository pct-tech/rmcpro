import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { quizQuestions } from "@/lib/quizData";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import LeadCaptureModal from "@/components/LeadCaptureModal";

export default function Quiz() {
  const [, setLocation] = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);

  const question = quizQuestions[currentQuestion];
  const progress = question.progressPercent;
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;
  const canProceed = selectedOptions.length > 0;

  useEffect(() => {
    const savedAnswer = answers[question.id];
    if (savedAnswer) {
      setSelectedOptions(Array.isArray(savedAnswer) ? savedAnswer : [savedAnswer]);
    } else {
      setSelectedOptions([]);
    }
  }, [currentQuestion, question.id, answers]);

  // Mostrar modal na pergunta 5 (índice 4) se ainda não foi mostrado
  useEffect(() => {
    if (currentQuestion === 4 && !hasShownModal) {
      const timer = setTimeout(() => {
        setShowLeadModal(true);
        setHasShownModal(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentQuestion, hasShownModal]);

  const handleOptionSelect = (optionValue: string) => {
    if (question.type === 'binary' || question.type === 'visual') {
      setSelectedOptions([optionValue]);
    } else {
      setSelectedOptions(prev =>
        prev.includes(optionValue)
          ? prev.filter(v => v !== optionValue)
          : [...prev, optionValue]
      );
    }
  };

  const handleNext = () => {
    const answer = (question.type === 'binary' || question.type === 'visual') ? selectedOptions[0] : selectedOptions;
    setAnswers(prev => ({ ...prev, [question.id]: answer }));

    if (isLastQuestion) {
      sessionStorage.setItem('quizAnswers', JSON.stringify({ ...answers, [question.id]: answer }));
      setLocation('/loading');
    } else {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleLeadSubmit = (data: { name: string; email: string; whatsapp: string }) => {
    // Salvar lead data no sessionStorage para usar na página de resultado
    sessionStorage.setItem('leadData', JSON.stringify(data));
    setShowLeadModal(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <LeadCaptureModal
        isOpen={showLeadModal}
        onClose={() => setShowLeadModal(false)}
        onSubmit={handleLeadSubmit}
        questionNumber={currentQuestion + 1}
      />
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">
                  Pergunta {currentQuestion + 1} de {quizQuestions.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  Fase: {question.phase === 'diagnosis' ? 'Diagnóstico' : 'Objetivos'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">{Math.round(progress)}%</p>
              </div>
            </div>

            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </header>

      <main className="flex-1 py-12 md:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12 space-y-4">
              <h1 className="text-display text-3xl md:text-5xl leading-tight">
                {question.question}
              </h1>
              {question.subtitle && (
                <p className="text-muted-foreground text-lg">
                  {question.subtitle}
                </p>
              )}
              {question.type === 'multiple' && (
                <p className="text-muted-foreground">
                  Selecione todas as opções que se aplicam
                </p>
              )}
            </div>

            <div className={cn(
              "space-y-4",
              question.type === 'visual' && "grid grid-cols-1 md:grid-cols-2 gap-4"
            )}>
              {question.options.map((option) => {
                const isSelected = selectedOptions.includes(option.value);

                return (
                  <button
                    key={option.id}
                    onClick={() => handleOptionSelect(option.value)}
                    className={cn(
                      "text-left p-6 border-2 transition-all duration-300 relative group overflow-hidden",
                      question.type === 'visual' ? "rounded-lg" : "",
                      isSelected
                        ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                        : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
                    )}
                  >
                    <div className={cn(
                      "absolute top-0 left-0 w-1 h-full bg-primary transition-all duration-300",
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                    )} />

                    <div className="flex items-center gap-4 relative z-10">
                      {option.emoji && (
                        <div className={cn(
                          "text-3xl flex-shrink-0 transition-transform duration-300",
                          isSelected && "scale-110"
                        )}>
                          {option.emoji}
                        </div>
                      )}

                      <div className="flex-1">
                        <p className={cn(
                          "text-lg font-semibold transition-colors",
                          isSelected ? "text-primary" : "text-foreground"
                        )}>
                          {option.label}
                        </p>
                        {option.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {option.description}
                          </p>
                        )}
                      </div>

                      <div className={cn(
                        "flex-shrink-0 transition-all duration-300",
                        isSelected ? "opacity-100 scale-100" : "opacity-0 scale-50"
                      )}>
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-12 flex items-center justify-between gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={handleBack}
                disabled={currentQuestion === 0}
                className="group"
              >
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                Voltar
              </Button>

              <Button
                size="lg"
                onClick={handleNext}
                disabled={!canProceed}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 group"
              >
                {isLastQuestion ? 'Finalizar Análise' : 'Próxima'}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Overlay quando modal está aberto */}
      {showLeadModal && <div className="fixed inset-0 z-40" />}

      <footer className="border-t border-border bg-card/30 py-4">
        <div className="container">
          <div className="flex items-center justify-center gap-2">
            {['diagnosis', 'objectives'].map((phase: string, idx: number) => {
              const isActive = question.phase === phase;
              const isPast = ['diagnosis', 'objectives'].indexOf(question.phase as string) > idx;

              return (
                <div key={`${phase}-${idx}`} className="flex items-center">
                  <div className={cn(
                    "w-3 h-3 rounded-full transition-all duration-300",
                    isActive ? "bg-primary scale-125" :
                      isPast ? "bg-primary/50" : "bg-muted"
                  )} />
                  {idx < 1 && (
                    <div className={cn(
                      "w-8 h-0.5 mx-1",
                      isPast ? "bg-primary/50" : "bg-muted"
                    )} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
