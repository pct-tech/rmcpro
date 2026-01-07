import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { loadingMessages } from "@/lib/quizData";
import { Activity, Database, Shield, Sparkles } from "lucide-react";

const icons = [Activity, Database, Shield, Sparkles];

export default function Loading() {
  const [, setLocation] = useLocation();
  const [currentMessage, setCurrentMessage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    const messageInterval = setInterval(() => {
      setCurrentMessage(prev => {
        if (prev >= loadingMessages.length - 1) {
          clearInterval(messageInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 1250);

    const redirectTimer = setTimeout(() => {
      setLocation('/lead');
    }, 5000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      clearTimeout(redirectTimer);
    };
  }, [setLocation]);

  const CurrentIcon = icons[currentMessage] || Activity;

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-10" />
      
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse"
            style={{
              top: `${20 + i * 15}%`,
              left: '-100%',
              right: '-100%',
              transform: `rotate(${8 + i * 2}deg)`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: '2s'
            }}
          />
        ))}
      </div>

      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto text-center space-y-12">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse" />
            <div className="relative w-24 h-24 mx-auto bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary flex items-center justify-center">
              <CurrentIcon className="w-12 h-12 text-primary animate-pulse" />
            </div>
            
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '3s' }}>
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary rounded-full -translate-x-1/2" />
            </div>
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}>
              <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-primary rounded-full -translate-x-1/2" />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-display text-3xl md:text-4xl text-foreground min-h-[4rem] flex items-center justify-center">
              {loadingMessages[currentMessage]}
            </h2>
            
            <div className="max-w-md mx-auto space-y-3">
              <div className="relative h-3 bg-muted overflow-hidden border border-border">
                <div 
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-primary to-primary/80 transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                />
                <div 
                  className="absolute inset-y-0 w-1 bg-primary-foreground shadow-lg transition-all duration-100"
                  style={{ left: `${progress}%` }}
                />
              </div>
              
              <p className="text-primary font-mono text-lg font-bold">
                {progress}%
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: 'Amostras', value: '2.047' },
              { label: 'Padrões', value: '156' },
              { label: 'Precisão', value: '94.3%' },
              { label: 'Confiança', value: '98.1%' }
            ].map((stat, idx) => (
              <div 
                key={idx}
                className="p-4 bg-card/50 border border-border backdrop-blur-sm"
              >
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  {stat.label}
                </p>
                <p className="text-xl font-mono font-bold text-primary">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground animate-pulse">
            Aguarde enquanto processamos sua análise personalizada...
          </p>
        </div>
      </div>
    </div>
  );
}
