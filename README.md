# Agent Trace Player

Uma pessoa escolhe um horário, pergunta sobre transporte e volta para confirmar. Qual agente detém o contexto em cada turno? Explore a conversa e a trilha interna lado a lado em 13 etapas.

## Rodar localmente

Na raiz, execute `python3 -m http.server 8000 --bind 127.0.0.1` e abra [localhost:8000](http://127.0.0.1:8000). Use Node.js 22+ e `node --test` para testar a reprodução. Sem instalação de pacotes.

- Pause na etapa 6 e identifique a troca de responsável.
- Avance até a etapa 9. A opção voltou à agenda, mas ainda não existe reserva.
- Compare as etapas 10 e 11 para separar o consentimento da escrita.

[scenario.js](js/scenario.js) contém a simulação fictícia. [engine.js](js/engine.js) reconstrói o estado a partir do prefixo de eventos. [player.js](js/player.js) controla tempo, pausa e navegação. Tudo é executado no navegador, sem enviar mensagens ou fazer reservas reais.
