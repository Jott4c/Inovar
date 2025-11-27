import { Button } from "@/components/ui/button";
import { Calendar, Phone } from "lucide-react";
import heroImage from "@/assets/hero-inovar.png";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-primary-light/20 to-background overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMGJjZDQiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAgNHYyaDJ2LTJoLTJ6bS0yIDJ2Mmgydi0yaC0yem0wLTR2Mmgydi0yaC0yem0yLTJ2LTJoLTJ2Mmgyem0wLTRoLTJ2Mmgydi0yem0yIDJ2LTJoLTJ2Mmgyem0wIDR2LTJoLTJ2Mmgyem0yLTJ2Mkg0MHYtMmgtMnptMCAwaDJ2Mmgtdi0yem0wIDR2Mmgydi0yaC0yem0wIDBoLTJ2Mmgydi0yem0yLTJ2Mmgydi0yaC0yem0wIDBoMnYtMmgtMnYyem0wLTRoMnYtMmgtMnYyem0wIDBoLTJ2LTJoMnYyem0yIDJ2LTJoLTJ2Mmgyem0wIDBoMnYyaC0ydi0yem0wIDR2Mmgydi0yaC0yem0wIDBoLTJ2Mmgydi0yem0yLTJ2Mmgydi0yaC0yem0wIDBoMnYtMmgtMnYyem0wLTRoMnYtMmgtMnYyem0wIDBoLTJ2LTJoMnYyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up mt-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              INOVAR Odontologia
              <span className="block text-primary">
                Seu Sorriso é Nossa Prioridade
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
              Tratamentos odontológicos de excelência com tecnologia de ponta e
              atendimento humanizado. Cuidamos do seu sorriso com dedicação e
              profissionalismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary-dark text-primary-foreground shadow-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                asChild
              >
                <a
                  href="https://wa.me/message/IS6U3XJVID6HM1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Agendar Consulta
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 transition-all duration-300"
                asChild
              >
                <a href="tel:+5567991547676">
                  <Phone className="mr-2 h-5 w-5" />
                  (67) 99154-7676
                </a>
              </Button>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">15+</div>
                <div className="text-sm text-muted-foreground">
                  Anos de Experiência
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">
                  5000+
                </div>
                <div className="text-sm text-muted-foreground">
                  Pacientes Atendidos
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Satisfação</div>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in hidden lg:flex justify-center">
            <div className="absolute -top-6 -right-6 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
            <img
              src={heroImage}
              alt="Consultório Odontológico Moderno"
              className="relative rounded-3xl shadow-2xl w-full max-w-lg h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
