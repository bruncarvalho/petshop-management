## Problema ##
Hoje os agendamentos são registrados em um caderno, o sistema permitirá que os agendamentos sejam feitos em um só lugar para que o dono tenha acesso de forma rápida quando precisar consultar, e não tenha problemas de conflitos em agendamentos.
Outro problema recorrente são as faltas sem aviso (sem cancelamento).

## Usuário ##
Será utilizado pelo dono e atendentes.

## Funcionalidades do MVP (Produto Mínimo Viável) ##
- Cadastrar clientes
- Realizar os agendamentos
- Consultar agendamentos
- Reagendar agendamentos
- Cancelar agendamentos
- Registrar falta do cliente
- Input com os questionários
    - Tutor:
        - Nome, endereço, telefone 1, telefone 2
    - Animal:
        - Nome, raça, porte, medicamentos, antiparasitário, alergias, produtos próprios, saúde, pele, comportamento.

## Regra de negócio ##
- Ficha de saúde:
    - Todas as perguntas deverão ser respondidas.
    - Para cada resposta positiva, deverá ser obrigatório o preenchimento de uma observação correspondente.
    - Cada pergunta poderá possuir apenas uma observação
      por ficha de saúde.
    - O histórico das fichas de saúde deverá ser preservado.

- Duração por serviço:
    - Banho e tosa:
        - Pequeno e médio porte: 1 hora.
        - Grande porte: 1 hora e 20 minutos.
    - Banho:
        - Pequeno e médio porte: 40 minutos.
        - Grande porte: 1 hora.
    - Tosa:
        - Pequeno e médio porte: 20 minutos.
        - Grande porte: 20 minutos.

- Valor do serviço:
    - Banho e tosa:
        - Pequeno e médio porte: R$ 100,00.
        - Grande porte: R$ 140,00.
    - Banho:
        - Pequeno e médio porte: R$ 60,00.
        - Grande porte: R$ 100,00.
    - Tosa:
        - Pequeno e médio porte: R$ 60,00.
        - Grande porte: R$ 100,00.

- Compatibilidade entre porte do animal e serviço:
    - Animais de porte P ou M utilizam serviços da categoria PM.
    - Animais de porte G utilizam serviços da categoria G.

- Horário de funcionamento:
    - Segunda a sexta: 09:00 às 12:00 | 13:30 às 17:00
    - Sábado: 09:00 às 12:00
    - Domingo: Fechado
    - O horário previsto de término do serviço deverá
      respeitar o horário de funcionamento, sem
      ultrapassar o intervalo de almoço ou o encerramento
      do expediente.

- Um atendimento por vez, pois existem duas atendentes, um dono administrando e uma pessoa somente executando o serviço.

- Regra de cancelamento:
    Prazo para cancelamento de até 24 horas, se houver cancelamento depois desse prazo, será cobrado o valor integral do serviço.

- Regra de falta:
    Caso o cliente tenha faltado sem cancelamento, ficará registrado a falta, o impossibilitando de agendar novamente sem quitar esse valor integral do serviço anterior.

## Decisões técnicas ##
- Todas as perguntas da ficha de saúde devem ser respondidas.
- Preservar o histórico das fichas de saúde do animal.
- Essas decisões foram tomadas durante a modelagem e não representam exigências do proprietário.

## Fora do escopo (por enquanto) ##
- Pagamento online.
- Integração com WhatsApp.
- Aplicativo para o tutor.
- Registro de fotos do animal antes e depois do serviço.
- Envio automático de lembretes para confirmação de agendamentos.