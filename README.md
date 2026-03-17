# 💈 Barber Booking System - Barberia do Danilo

Este é um projeto de agendamento online desenvolvido para resolver a organização de horários de uma barbearia local. O sistema permite que o cliente escolha o serviço, o profissional e o horário, salvando os dados em tempo real e integrando com o WhatsApp do barbeiro.

## 🚀 Tecnologias Utilizadas

* **Frontend:** [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
* **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
* **Backend as a Service:** [Supabase](https://supabase.com/) (PostgreSQL)
* **Deploy:** [Vercel](https://vercel.com/)
* **Documentação:** Mermaid UML

## 🛠️ Arquitetura e Fluxo de Dados

O projeto utiliza uma arquitetura moderna onde o Frontend consome diretamente os serviços do Supabase com políticas de segurança de nível de linha (RLS).

### Diagrama de Sequência
O fluxo abaixo descreve desde o preenchimento dos dados até a notificação via WhatsApp:

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend (React/Vite)
    participant B as Supabase (DB)
    participant W as WhatsApp API

    U->>F: Preenche Nome, Telefone e Horário
    F->>B: Envia Dados (POST /agendamentos)
    Note over B: Validação de Segurança RLS
    B-->>F: Confirmação de Sucesso (201)
    F->>W: Redireciona para wa.me/5592...
    W-->>U: Abre WhatsApp com Mensagem Pronta