# Servidor opcional do Tokengotchi

O desktop é a aplicação principal. Ele coleta o uso local, mantém o progresso e desenha o bichinho. O servidor só precisa rodar quando você quiser sincronizar o estado com outro dispositivo, como um [ESP32](../integrations/esp32/README.md).

```text
Tokengotchi desktop  ── HTTP ──▶  Servidor opcional  ◀── HTTP / SSE ──  ESP32
```

Quando a sincronização está habilitada, o desktop envia o estado visual do pet. Esse estado tem prioridade na visualização remota, então o dispositivo acompanha o estágio e o humor exibidos no PC. Se o desktop ficar offline, o servidor continua entregando o último estado visual recebido. O cliente também pode enviar lotes de uso do Codex, registrados separadamente. Somente fonte, quantidade de tokens, calorias e ID do lote são enviados, conforme o consentimento local. O texto das conversas fica no computador.

## Executar localmente

Com Node.js e as dependências instaladas, execute em terminais separados na raiz do repositório:

```sh
npm run server
npm run desktop:connected
```

O servidor escuta em `127.0.0.1:4740` por padrão. Use [GET /status](http://127.0.0.1:4740/status) para conferir o estado publicado pelo desktop. Para usar apenas o aplicativo desktop, execute `npm start` com a integração remota desativada.

Para habilitar a sincronização a cada abertura do desktop, ajuste a propriedade `remotePet` em `sources.json` na pasta de dados do aplicativo. No Windows, ela fica em `%APPDATA%\Tokengotchi\sources.json`.

```json
{
  "remotePet": {
    "enabled": true,
    "url": "http://127.0.0.1:4740",
    "project": "C:/Projetos/tokengotchi"
  }
}
```

Acrescente essa propriedade ao objeto existente para preservar as demais configurações. Com a fonte Codex habilitada no desktop, o coletor remoto usa o diretório definido em `project`; `includeSessions` aceita uma lista de IDs de conversas específicas fora desse diretório.

## Disponibilizar na rede

Instale apenas as dependências de execução com `npm ci --omit=dev` no servidor. Configure as variáveis abaixo antes de iniciar `npm run server`.

| Variável | Uso |
| --- | --- |
| `TOKENGOTCHI_PROTO_HOST` | Interface de escuta. Use o IP local do servidor ou `0.0.0.0` para aceitar conexões da rede. |
| `TOKENGOTCHI_PROTO_PORT` | Porta HTTP. O padrão é `4740`. |
| `TOKENGOTCHI_PROTO_KEY` | Chave Bearer. Obrigatória quando o servidor escuta fora de `127.0.0.1`. Quando definida, vale para todas as rotas. |
| `TOKENGOTCHI_PROTO_DATA` | Diretório persistente. No Windows, o padrão é `%LOCALAPPDATA%\TokengotchiPrototype`. Nos demais sistemas, é `~/TokengotchiPrototype`. |

No desktop, use o endereço acessível pela rede em `remotePet.url` ou configure `TOKENGOTCHI_PROTO_URL`. Se o servidor usa uma chave, configure `TOKENGOTCHI_PROTO_KEY` no desktop também. Ao mudar a origem ou o projeto do coletor, use outro diretório de estado para isolar os cursores. Para acesso externo, use HTTPS em um proxy reverso com buffering de SSE desativado.

## API

| Método e rota | Uso |
| --- | --- |
| `PUT /pet/display` | Desktop publica estágio, humor, saúde, saciedade e indicador de morte. |
| `POST /usage` | Coletor registra um lote de uso. Reenviar o mesmo ID não duplica a contagem. |
| `GET /status` | Estado atual em JSON. Adequado para consulta periódica. |
| `GET /events` | Estado inicial e mudanças via SSE. |
| `GET /pet/display.jpg` | Imagem estática JPEG de 240 × 240. Suporta ETag e `If-None-Match`. |

A API distribui o sprite por estado ou imagem. A animação pode ser feita pelo firmware no próprio dispositivo. Um [adaptador de compatibilidade](../integrations/legacy-clock/README.md) atende painéis legados específicos e não faz parte da integração genérica.

## Testes

- `npm test` testa o desktop e as regras do jogo.
- `npm run test:server` testa coleta incremental, autenticação, SSE, espelhamento e JPEG com dados de exemplo.
