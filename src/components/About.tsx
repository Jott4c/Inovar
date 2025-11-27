import { CheckCircle2 } from "lucide-react";

const About = () => {
  const features = [
    "Equipamentos de última geração",
    "Equipe altamente qualificada",
    "Atendimento personalizado",
    "Ambiente acolhedor e moderno",
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Sobre Nossa Clínica
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Há mais de 15 anos cuidando do sorriso de milhares de pacientes com dedicação, 
              tecnologia e um atendimento humanizado que faz toda a diferença.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nossa missão é proporcionar saúde bucal e bem-estar através de tratamentos 
              de excelência, sempre respeitando as necessidades individuais de cada paciente.
            </p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative animate-fade-in">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-primary/10 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="text-4xl font-bold text-primary mb-2">15+</div>
                  <div className="text-foreground">Anos de Experiência</div>
                </div>
                <div className="bg-primary/10 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="text-4xl font-bold text-accent mb-2">98%</div>
                  <div className="text-foreground">Satisfação</div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-primary/10 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="text-4xl font-bold text-primary mb-2">5000+</div>
                  <div className="text-foreground">Pacientes</div>
                </div>
                <div className="bg-primary/10 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-foreground">Suporte</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
