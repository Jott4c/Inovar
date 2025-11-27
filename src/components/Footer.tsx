import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary">INOVAR Odontologia</h3>
            <p className="text-background/80 leading-relaxed">
              Cuidando do seu sorriso com excelência e dedicação há mais de 15 anos.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-background/80">
              <div className="flex items-start gap-2">
                <Phone className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>(67) 99154-7676</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>inovarodontologia6@gmail.com</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Endereço</h4>
            <div className="flex items-start gap-2 text-background/80">
              <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <span>
                R. Fátima do Sul, 837 - Vila Sao Jorge da Lagoa<br />
                Campo Grande - MS<br />
                CEP 79094-440
              </span>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Horário de Atendimento</h4>
            <div className="flex items-start gap-2 text-background/80">
              <Clock className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <div>
                <div>Segunda a Sexta: 8h - 19h</div>
                <div>Sábado: 8h - 13h</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center text-background/60">
          <p>&copy; 2024 INOVAR Odontologia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
