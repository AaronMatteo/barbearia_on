import { useState, useEffect } from "react";
import { format, isSunday, isMonday, isToday, setHours, setMinutes, isBefore } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const SERVICES = [
  { label: "Corte - R$ 50", value: "Corte" },
  { label: "Corte Degradê - R$ 55", value: "Corte Degradê" },
  { label: "Barba - R$ 40", value: "Barba" },
  { label: "Sobrancelha - R$ 10", value: "Sobrancelha" },
  { label: "Combo (Corte + Barba) - R$ 80", value: "Combo" },
  { label: "Combo (Sobrancelha + Corte) - R$ 60", value: "Combo Sobrancelha + Corte" },
];

const PROFESSIONALS = ["João", "Pedro", "Marcos"];

const ALL_HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

// Brazilian holidays 2026 (fixed dates)
const HOLIDAYS_2026 = [
  "2026-01-01", "2026-04-03", "2026-04-21", "2026-05-01",
  "2026-06-04", "2026-09-07", "2026-10-12", "2026-11-02",
  "2026-11-15", "2026-12-25",
];

function isHoliday(date: Date) {
  const str = format(date, "yyyy-MM-dd");
  return HOLIDAYS_2026.includes(str);
}

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BookingModal({ open, onOpenChange }: BookingModalProps) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [servico, setServico] = useState("");
  const [profissional, setProfissional] = useState("");
  const [date, setDate] = useState<Date>();
  const [hour, setHour] = useState<number | null>(null);
  const [bookedHours, setBookedHours] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch booked hours when date or professional changes
  useEffect(() => {
    if (!date || !profissional) {
      setBookedHours([]);
      return;
    }

    const fetchBooked = async () => {
      const dayStart = format(date, "yyyy-MM-dd") + "T00:00:00";
      const dayEnd = format(date, "yyyy-MM-dd") + "T23:59:59";

      const { data } = await supabase
        .from("agendamentos")
        .select("data_hora")
        .eq("profissional", profissional)
        .gte("data_hora", dayStart)
        .lte("data_hora", dayEnd);

      if (data) {
        setBookedHours(data.map((r) => new Date(r.data_hora).getHours()));
      }
    };

    fetchBooked();
  }, [date, profissional]);

  const availableHours = ALL_HOURS.filter((h) => {
    if (bookedHours.includes(h)) return false;
    if (date && isToday(date)) {
      const now = new Date();
      const slotTime = setMinutes(setHours(new Date(), h), 0);
      if (isBefore(slotTime, now)) return false;
    }
    return true;
  });

  const isDateDisabled = (d: Date) => {
    if (isBefore(d, setHours(setMinutes(new Date(), 0), 0))) return true;
    if (isSunday(d)) return true;
    if (isHoliday(d)) return true;
    return false;
  };

  const handleSubmit = async () => {
    if (!nome || !whatsapp || !servico || !profissional || !date || hour === null) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }

    // Build WhatsApp URL before async call to avoid popup blocker
    const dataHora = new Date(date);
    dataHora.setHours(hour, 0, 0, 0);
    const formattedDate = format(dataHora, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
    const msg = encodeURIComponent(
      `Olá Danilo, um novo agendamento foi realizado!\n\nCliente: ${nome}\nWhatsApp: ${whatsapp}\nServiço: ${servico}\nProfissional: ${profissional}\nData/Hora: ${formattedDate}`
    );
    const whatsappUrl = `https://wa.me/55?text=${msg}`;

    setLoading(true);

    const dataHoraISO = dataHora.toISOString();

    const { error } = await supabase.from("agendamentos").insert({
      nome_cliente: nome,
      whatsapp: whatsapp.replace(/\D/g, ""),
      servico,
      profissional,
      data_hora: dataHoraISO,
    });

    setLoading(false);

    if (error) {
      if (error.code === "23505") {
        toast({ title: "Este horário já foi reservado!", description: "Escolha outro horário.", variant: "destructive" });
      } else {
        toast({ title: "Erro ao agendar", description: "Ocorreu um erro inesperado. Tente novamente mais tarde.", variant: "destructive" });
      }
      return;
    }

    // Use location.href as fallback if window.open is blocked
    const newWindow = window.open(whatsappUrl, "_blank");
    if (!newWindow) {
      window.location.href = whatsappUrl;
    }

    toast({ title: "Agendamento confirmado! ✅" });
    onOpenChange(false);
    setNome("");
    setWhatsapp("");
    setServico("");
    setProfissional("");
    setDate(undefined);
    setHour(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Agendar Horário</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Nome */}
          <div>
            <Label>Nome</Label>
            <Input placeholder="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>

          {/* WhatsApp */}
          <div>
            <Label>WhatsApp</Label>
            <Input
              placeholder="(00) 00000-0000"
              value={whatsapp}
              onChange={(e) => setWhatsapp(formatPhone(e.target.value))}
            />
          </div>

          {/* Serviço */}
          <div>
            <Label>Serviço</Label>
            <Select value={servico} onValueChange={setServico}>
              <SelectTrigger><SelectValue placeholder="Selecione o serviço" /></SelectTrigger>
              <SelectContent>
                {SERVICES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Profissional */}
          <div>
            <Label>Profissional</Label>
            <Select value={profissional} onValueChange={(v) => { setProfissional(v); setHour(null); }}>
              <SelectTrigger><SelectValue placeholder="Selecione o profissional" /></SelectTrigger>
              <SelectContent>
                {PROFESSIONALS.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Data */}
          <div>
            <Label>Data</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "dd/MM/yyyy") : "Selecione a data"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => { setDate(d); setHour(null); }}
                  disabled={isDateDisabled}
                  locale={ptBR}
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Horário */}
          {date && profissional && (
            <div>
              <Label className="flex items-center gap-1 mb-2"><Clock className="h-4 w-4" /> Horário</Label>
              <div className="grid grid-cols-4 gap-2">
                {ALL_HOURS.map((h) => {
                  const available = availableHours.includes(h);
                  return (
                    <Button
                      key={h}
                      variant={hour === h ? "default" : "outline"}
                      size="sm"
                      disabled={!available}
                      onClick={() => setHour(h)}
                      className={cn(
                        !available && "opacity-40 cursor-not-allowed",
                        hour === h && "bg-primary text-primary-foreground"
                      )}
                    >
                      {String(h).padStart(2, "0")}:00
                    </Button>
                  );
                })}
              </div>
            </div>
          )}

          <Button onClick={handleSubmit} disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6">
            {loading ? "Agendando..." : "Confirmar Agendamento"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
