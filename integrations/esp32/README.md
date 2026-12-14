# Integração com ESP32

O ESP32 é um cliente do [servidor opcional](../../server/README.md). A API funciona por HTTP, independentemente da placa, da tela e da biblioteca gráfica. O projeto entrega o servidor e o contrato da API. O firmware da placa, o driver da tela e a pinagem ficam a cargo da integração de hardware.

## Primeiro teste

1. Suba o servidor na mesma rede do ESP32, em uma interface acessível pela placa. Use o IP ou nome do servidor na rede, por exemplo `http://192.168.1.10:4740`.
2. No firmware, conecte a placa ao Wi-Fi e faça `GET /status`. Se a chave estiver configurada no servidor, envie `Authorization: Bearer <chave>`.
3. Leia `stage`, `mood`, `level`, `health`, `satiety` e `dead`. Mapeie o estágio e o humor para os sprites ou animações disponíveis na placa. Mantenha o último quadro durante reconexões.

Exemplo dos campos de interesse em `GET /status` ou `GET /events`:

```json
{
  "stage": "filhote",
  "mood": "feliz",
  "level": 3,
  "health": 100,
  "satiety": 90,
  "dead": false
}
```

Use consulta a cada 5 a 10 segundos para uma implementação simples. Para testar o estado no PC antes de configurar o firmware:

```sh
curl -H "Authorization: Bearer <chave>" http://192.168.1.10:4740/status
```

## Atualização ao vivo ou imagem pronta

- **Eventos SSE.** Abra `GET /events` com a mesma autenticação. O servidor envia o estado inicial e depois envia linhas `data: {…}` separadas por uma linha em branco. Use o estado recebido para trocar de sprite e continue animando localmente. Ignore comentários `: ping` e reconecte se a conexão cair. O fluxo pode incluir `displayMood` para expressões temporárias.
- **JPEG pronto.** Se o firmware já decodifica JPEG, use `GET /pet/display.jpg`. A imagem tem 240 × 240 pixels. Guarde o `ETag` da resposta e envie-o em `If-None-Match` na próxima consulta. Um `304` indica que pode manter a imagem atual.

Se o servidor estiver fora da rede local, use HTTPS e valide o certificado no firmware. Guarde a senha do Wi-Fi e a chave de API na configuração do dispositivo.
