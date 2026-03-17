import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Scissors, Clock, MapPin, Instagram, Phone } from "lucide-react";
import BookingModal from "@/components/BookingModal";
import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.png";
import barberJoao from "@/assets/barber-joao.jpg";
import barberPedro from "@/assets/barber-pedro.jpg";
import barberMarcos from "@/assets/barber-marcos.jpg";

const SERVICES = [
  { name: "Corte", price: "R$ 50", desc: "Corte moderno e personalizado" },
  { name: "Corte Degradê", price: "R$ 55", desc: "Degradê preciso e estiloso" },
  { name: "Barba", price: "R$ 40", desc: "Barba alinhada com navalha" },
  { name: "Sobrancelha", price: "R$ 10", desc: "Design e acabamento" },
  { name: "Combo (Corte + Barba)", price: "R$ 80", desc: "Corte + Barba com desconto" },
  { name: "Combo (Sobrancelha + Corte)", price: "R$ 60", desc: "Sobrancelha + Corte com desconto" },
];

const BARBERS = [
  { name: "João", role: "Especialista em Degradê", img: barberJoao },
  { name: "Pedro", role: "Barba & Acabamento", img: barberPedro },
  { name: "Marcos", role: "Corte Clássico", img: barberMarcos },
];

export default function Index() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <img src={logo} alt="Barber Shop Logo" className="h-10" />
          <div className="hidden md:flex gap-6 text-sm text-muted-foreground">
            <a href="#inicio" className="hover:text-primary transition-colors">Início</a>
            <a href="#sobre" className="hover:text-primary transition-colors">Sobre</a>
            <a href="#profissionais" className="hover:text-primary transition-colors">Profissionais</a>
            <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
          </div>
          <Button onClick={() => setBookingOpen(true)} size="sm" className="bg-primary text-primary-foreground">
            Agendar
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Barbearia" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/70" />
        </div>
        <div className="relative text-center px-4 max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-foreground">
            Estilo & <span className="text-primary">Tradição</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Experiência premium em barbearia. Cortes precisos, ambiente exclusivo.
          </p>
          <Button onClick={() => setBookingOpen(true)} size="lg" className="bg-primary text-primary-foreground text-lg px-10 py-6 hover:bg-primary/90">
            <Scissors className="mr-2 h-5 w-5" /> Agendar Agora
          </Button>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-24 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary shadow-lg flex-shrink-0">
            <img src={barberJoao} alt="João - Fundador da Barbearia" className="w-full h-full object-cover" />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold text-primary mb-4">Sobre Nós</h2>
            <div className="w-16 h-0.5 bg-primary mx-auto md:mx-0 mb-6" />
            <p className="text-muted-foreground text-lg leading-relaxed">
              Fundada por <strong className="text-foreground">João</strong>, há mais de 10 anos cuidando do estilo masculino com excelência. 
              Nossa barbearia une tradição e modernidade, oferecendo um ambiente 
              exclusivo onde cada detalhe é pensado para proporcionar a melhor 
              experiência ao nosso cliente.
            </p>
          </div>
        </div>
      </section>

      {/* Profissionais */}
      <section id="profissionais" className="py-24 px-4 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-primary text-center mb-12">Nossos Profissionais</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {BARBERS.map((b) => (
              <Card key={b.name} className="bg-card border-border overflow-hidden group">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={b.img} alt={b.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <CardContent className="p-5 text-center">
                  <h3 className="text-xl font-bold text-foreground">{b.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{b.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-primary text-center mb-12">Serviços & Preços</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {SERVICES.map((s) => (
              <Card key={s.name} className="bg-card border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-6 flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{s.name}</h3>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                  <span className="text-2xl font-bold text-primary">{s.price}</span>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button onClick={() => setBookingOpen(true)} size="lg" className="bg-primary text-primary-foreground px-10 py-6 text-lg">
              Agendar Agora
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/30 border-t border-border py-12 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-primary font-bold text-lg mb-3">Endereço</h3>
            <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2">
              <MapPin className="h-4 w-4" /> Rua da Barbearia, 123 — Centro
            </p>
          </div>
          <div>
            <h3 className="text-primary font-bold text-lg mb-3">Horários</h3>
            <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2">
              <Clock className="h-4 w-4" /> Seg a Sáb: 09h–20h
            </p>
            <p className="text-muted-foreground text-sm mt-1">Domingos e feriados: Fechado</p>
          </div>
          <div>
            <h3 className="text-primary font-bold text-lg mb-3">Redes Sociais</h3>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Phone className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        {/* Mapa */}
        <div className="max-w-5xl mx-auto mt-10 rounded-lg overflow-hidden border border-border">
          <iframe
            title="Localização da Barbearia"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976581526907!2d-46.6522202!3d-23.5505199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAyLjAiUyA0NsKwMzknMDguMCJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="text-center text-muted-foreground text-sm mt-8">© 2026 Barber Shop. Todos os direitos reservados.</p>
      </footer>

      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
    </div>
  );
}
