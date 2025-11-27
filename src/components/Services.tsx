import { Sparkles, Shield, Smile, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Smile,
    title: "Ortodontia",
    description: "Aparelhos fixos e móveis para alinhamento perfeito dos dentes.",
  },
  {
    icon: Sparkles,
    title: "Estética Dental",
    description: "Clareamento, lentes de contato e facetas para um sorriso radiante.",
  },
  {
    icon: Shield,
    title: "Implantes",
    description: "Reposição de dentes com implantes de última geração.",
  },
  {
    icon: Zap,
    title: "Tratamento a Laser",
    description: "Procedimentos mais rápidos e confortáveis com tecnologia laser.",
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma gama completa de tratamentos odontológicos com equipamentos modernos e técnicas avançadas.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-border hover:border-primary/50 transition-all duration-300 hover:shadow-medium hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
