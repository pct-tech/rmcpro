import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";
import { CheckCircle2, Mail, Phone, Lock } from "lucide-react";
import { toast } from "sonner";

export default function Lead() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({ name: '', email: '', whatsapp: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.whatsapp) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    sessionStorage.setItem('leadData', JSON.stringify(formData));
    toast.success('Análise completa! Preparando seus resultados...');
    setTimeout(() => setLocation('/resultado'), 1000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center py-12">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-6 mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-sm">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Análise Concluída</span>
            </div>
            <h1 className="text-display text-4xl md:text-5xl leading-tight">
              Sua análise está <span className="text-primary">pronta</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Para receber seu relatório completo e o protocolo sugerido, insira seus dados abaixo
            </p>
          </div>

          <div className="bg-card border border-border p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-semibold">Nome Completo</Label>
                <Input id="name" type="text" placeholder="Digite seu nome" value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-12 bg-background border-border focus:border-primary" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-semibold flex items-center gap-2">
                  <Mail className="w-4 h-4" />E-mail
                </Label>
                <Input id="email" type="email" placeholder="seu@email.com" value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="h-12 bg-background border-border focus:border-primary" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="text-foreground font-semibold flex items-center gap-2">
                  <Phone className="w-4 h-4" />WhatsApp
                </Label>
                <Input id="whatsapp" type="tel" placeholder="(00) 00000-0000" value={formData.whatsapp}
                  onChange={(e) => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                  className="h-12 bg-background border-border focus:border-primary" required />
                <p className="text-xs text-muted-foreground">Enviaremos seu protocolo personalizado via WhatsApp</p>
              </div>
              <Button type="submit" size="lg" disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-6 relative overflow-hidden group">
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    Processando...
                  </span>
                ) : (
                  <>
                    <span className="relative z-10">Ver Meu Protocolo Personalizado</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                  </>
                )}
              </Button>
            </form>
            <div className="mt-8 pt-8 border-t border-border">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                {[
                  { icon: Lock, text: 'Dados 100% Seguros' },
                  { icon: CheckCircle2, text: 'Sem Spam' },
                  { icon: Mail, text: 'Resultado Imediato' }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <item.icon className="w-5 h-5 text-primary" />
                    <p className="text-xs text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              🔥 Mais de <span className="text-primary font-semibold">2.000 pessoas</span> já descobriram seu arquétipo metabólico
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
