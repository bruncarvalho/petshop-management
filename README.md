## Problema ##
Hoje os agendamentos sao registrados em um caderno, o sistema permitira que os agendamentos sejam feitos em um so lugar para que o dono tenha acesso de forma rapida quando precisar consultar, e nao tenha problemas de conflitos em agendamentos.

## Usuario ##
Sera utilizado pelo dono e atendentes.

## Funcionalidades do MVP (Produto Minimo Viavel) ##
- Cadastrar clientes.
- Realizar os agendamentos
- Consultar agendamentos
- Reagendar agendamentos
- Cancelar agendamentos
- Input com os questionarios

## Regra de negocio ##
- Duracao por servico:
    - Banho e tosa:
        - Pequeno porte: 1 hora.
        - Grande porte: 1 hora e 20 minutos.
    - Banho:
        - Pequeno porte: 40 minutos.
        - Grande porte: 1 hora.
    - Tosa:
        - Pequeno porte: 20 minutos.
        - Grande porte: 20 minutos.

- Valor do Servico:
    - Banho: R$60,00
    - Tosa: R$60,00
    - Banho e tosa: R$100,00

- Horaio de funcionamento:
    - Segunda a Sexta: 09:00 as 12:00 | 13:30 as 17:00
    - Sabado: 09:00 a 12:00
    - Domingo: Fechado

- Um atendimento por vez

- Regra de cancelamento:
    Prazo para cancelamento de ate 24 horas, se houver cancelamento depois desse prazo, sera cobrado o valor integral do servico.