## Problema ##
Hoje os agendamentos são registrados em um caderno, o sistema permitirá que os agendamentos sejam feitos em um só lugar para que o dono tenha acesso de forma rápida quando precisar consultar, e não tenha problemas de conflitos em agendamentos.

## Usuário ##
Será utilizado pelo dono e atendentes.

## Funcionalidades do MVP (Produto Mínimo Viável) ##
- Cadastrar clientes.
- Realizar os agendamentos
- Consultar agendamentos
- Reagendar agendamentos
- Cancelar agendamentos
- Input com os questionários
    - Tutor:
        - Nome, endereço, telefone 1, telefone 2
    - Animal:
        - Nome, raça, porte, medicamentos, antiparasitário, alergias, produtos próprios, saúde, pele, comportamento.

## Regra de negócio ##
- Duração por serviço:
    - Banho e tosa:
        - Pequeno porte: 1 hora.
        - Grande porte: 1 hora e 20 minutos.
    - Banho:
        - Pequeno porte: 40 minutos.
        - Grande porte: 1 hora.
    - Tosa:
        - Pequeno porte: 20 minutos.
        - Grande porte: 20 minutos.

- Valor do serviço:
    - Banho: R$ 60,00
    - Tosa: R$ 60,00
    - Banho e tosa: R$ 100,00

- Horário de funcionamento:
    - Segunda a sexta: 09:00 às 12:00 | 13:30 às 17:00
    - Sábado: 09:00 às 12:00
    - Domingo: Fechado

- Um atendimento por vez

- Regra de cancelamento:
    Prazo para cancelamento de até 24 horas, se houver cancelamento depois desse prazo, será cobrado o valor integral do serviço.

## Fora do escopo (por enquanto) ##
- Pagamento online.
- Integração com WhatsApp.
- Aplicativo para o tutor.
- Registro de fotos do animal antes e depois do serviço.
- Envio automático de lembretes para confirmação de agendamentos.