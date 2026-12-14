# Adaptador para painéis legados

Este adaptador é opcional e atende aparelhos com o painel web Smart Weather Clock. A integração para firmware próprio está no [guia de ESP32](../esp32/README.md).

Com o servidor rodando, configure `TOKENGOTCHI_PROTO_CLOCK` com a URL do painel. Como alternativa local, grave um objeto com a propriedade `url` em `legacy-clock.json` no diretório de estado do servidor. O adaptador também aceita `TOKENGOTCHI_PROTO_URL` e `TOKENGOTCHI_PROTO_KEY` para conectar ao servidor.

- `npm run clock` acompanha o SSE e envia uma animação no formato do painel. Requer `curl` no PATH. Use `npm run clock -- --once` para um envio único ou `npm run clock -- --output ARQUIVO` para gerar o arquivo localmente.
- `node integrations/legacy-clock/photos.js` usa o modo Photo e guarda a foto e a configuração anteriores. Pare a ponte antes de restaurar com `node integrations/legacy-clock/photos.js --restore`.
