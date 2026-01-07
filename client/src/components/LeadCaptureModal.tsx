import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; whatsapp: string }) => void;
  questionNumber?: number;
}

export default function LeadCaptureModal({
  isOpen,
  onClose,
  onSubmit,
  questionNumber = 5,
}: LeadCaptureModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    // Simular envio
    setTimeout(() => {
      onSubmit(formData);
      setFormData({ name: "", email: "", whatsapp: "" });
      setIsSubmitting(false);
      onClose();
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={cn(
        "relative bg-card border-2 border-primary rounded-lg max-w-md w-full p-8 space-y-6",
        "animate-in fade-in zoom-in duration-300"
      )}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 rounded text-xs font-semibold text-primary uppercase tracking-wider">
            ⚡ Oferta Exclusiva
          </div>
          <h2 className="text-2xl font-black text-foreground">
            Não saia do quiz sem seu <span className="text-primary">Relatório Gratuito!</span>
          </h2>
          <p className="text-sm text-muted-foreground">
            Receba análise personalizada + protocolo recomendado direto no seu email
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              Nome Completo
            </label>
            <input
              type="text"
              placeholder="Seu nome"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-3 bg-muted border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-colors"
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              E-mail
            </label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-3 bg-muted border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-colors"
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              WhatsApp (opcional)
            </label>
            <input
              type="tel"
              placeholder="(11) 99999-9999"
              value={formData.whatsapp}
              onChange={(e) =>
                setFormData({ ...formData, whatsapp: e.target.value })
              }
              className="w-full px-4 py-3 bg-muted border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-colors"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || !formData.name || !formData.email}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-lg transition-all duration-300"
          >
            {isSubmitting ? "Enviando..." : "Receber Relatório Agora"}
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center space-y-2">
          <p className="text-xs text-muted-foreground">
            ✓ Seus dados estão 100% protegidos
          </p>
          <button
            onClick={onClose}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
          >
            Continuar sem inscrição
          </button>
        </div>

        {/* Benefits Badge */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2">
          <p className="text-xs font-semibold text-primary uppercase tracking-wider">
            Você vai receber:
          </p>
          <ul className="space-y-1 text-xs text-foreground">
            <li>✓ Análise do seu arquétipo metabólico</li>
            <li>✓ Protocolo personalizado em PDF</li>
            <li>✓ Acesso a comunidade exclusiva</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
