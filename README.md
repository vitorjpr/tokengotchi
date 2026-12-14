# Tokengotchi

**O Tokengotchi é um aplicativo desktop.** O bichinho e o progresso ficam no computador. Para espelhá-lo em um ESP32 ou outro dispositivo de rede, habilite o [servidor opcional](server/README.md) e siga o [guia de integração com ESP32](integrations/esp32/README.md).

<p align="center">
  <img src="docs/sprites/evolucao.png" alt="Evolução do Tokengotchi, do ovo ao dragão ancestral" width="640">
</p>

Um bichinho de estimação que mora num cantinho da sua tela e **se alimenta dos
tokens que você gasta com inteligência artificial**.

Trabalhou bastante hoje com IA? Ele come bem, fica feliz e cresce. Passou o fim de
semana longe do computador? Ele dorme, sente fome e te espera fraco na segunda —
mas vivo. Se você sumir de vez, aí morre, e é só chocar um ovo novo e começar de
novo.

Ele conta sozinho: não precisa apontar nada, nem digitar quanto você usou. O app lê
o que as ferramentas de IA já anotam no seu próprio computador — **só depois que
você autoriza cada uma**, no menu do ícone perto do relógio. **Nada é enviado
para lugar nenhum** — tudo acontece na sua máquina.

Funciona com **Claude Code**, **Codex CLI**, **Grok CLI** e **Cursor**.
Roda em **Mac, Windows e Linux**.

---

## Como ele reage

O bichinho muda de cara conforme você usa (ou deixa de usar) a IA:

| | | | |
| :---: | :---: | :---: | :---: |
| <img src="docs/sprites/humor-feliz.png" width="90"> | <img src="docs/sprites/humor-comendo.png" width="90"> | <img src="docs/sprites/humor-dormindo.png" width="90"> | <img src="docs/sprites/humor-com-fome.png" width="90"> |
| **Feliz**<br>barriga cheia | **Comendo**<br>chegou token novo | **Dormindo**<br>20 min parado | **Com fome**<br>começando a esvaziar |
| <img src="docs/sprites/humor-faminto.png" width="90"> | <img src="docs/sprites/humor-fraco.png" width="90"> | <img src="docs/sprites/humor-morto.png" width="90"> | |
| **Faminto**<br>barriga quase vazia | **Fraco**<br>saúde caindo | **Morto**<br>abandonado demais | |

---

## Como ele cresce

Do ovo ao dragão ancestral, são **19 níveis em nove formas**. Ele evolui conforme
o total de calorias que já comeu na vida — e cada nível dá um pouco mais de trabalho
que o anterior. A fome muda o humor e a cor do bichinho, mas não apaga a evolução.

### Primeiro, crescer

Ovo → broto → filhote → jovem → adulto. A aventura começa pequena:

|  |  |  |  |  |
| :---: | :---: | :---: | :---: | :---: |
| <img src="docs/sprites/estagio-ovo.png" alt="ovo: Primeiros passos" width="90"> | <img src="docs/sprites/estagio-broto.png" alt="broto: Uma nova vida" width="90"> | <img src="docs/sprites/estagio-filhote.png" alt="filhote: Descobrindo o mundo" width="90"> | <img src="docs/sprites/estagio-jovem.png" alt="jovem: Pronto para explorar" width="90"> | <img src="docs/sprites/estagio-adulto.png" alt="adulto: O começo da aventura" width="90"> |
| **ovo**<br>nível 1 | **broto**<br>nível 2 | **filhote**<br>nível 3 | **jovem**<br>nível 4 | **adulto**<br>nível 5 |

### Guerreiro: um equipamento de cada vez

Depois de adulto, ele vira guerreiro. Começa de mãos vazias e vai ganhando os
itens abaixo, nessa ordem. Não precisa comprar nem equipar nada: a aparência muda
sozinha quando ele chega ao próximo nível.

|  |  |  |  |  |
| :---: | :---: | :---: | :---: | :---: |
| <img src="docs/sprites/estagio-guerreiro.png" alt="guerreiro: Sem armas" width="90"> | <img src="docs/sprites/estagio-guerreiro-faca.png" alt="guerreiro: Faca" width="90"> | <img src="docs/sprites/estagio-guerreiro-espada.png" alt="guerreiro: Espada" width="90"> | <img src="docs/sprites/estagio-guerreiro-escudo.png" alt="guerreiro: Espada e escudo" width="90"> | <img src="docs/sprites/estagio-guerreiro-machado.png" alt="guerreiro: Machado" width="90"> |
| **Sem armas**<br>nível 6 | **Faca**<br>nível 7 | **Espada**<br>nível 8 | **Espada e escudo**<br>nível 9 | **Machado**<br>nível 10 |

### Ancião: uma pausa para a sabedoria

Depois do machado, vem a barba do ancião. Ele chega ao **nível 11** antes de
começar a aprender magia.

<p align="center">
  <img src="docs/sprites/estagio-anciao.png" alt="Ancião com barba, nível 11: sabedoria ancestral" width="90"><br>
  <strong>Sabedoria ancestral</strong>
</p>

### Mago: cajados e livros

O primeiro cajado é de madeira. Depois vêm o cristal, o grimório e, por fim,
um cajado astral com tomo arcano. Cada combinação é uma nova subfase:

|  |  |  |  |
| :---: | :---: | :---: | :---: |
| <img src="docs/sprites/estagio-mago.png" alt="mago: Cajado de madeira" width="90"> | <img src="docs/sprites/estagio-mago-cristal.png" alt="mago: Cajado de cristal" width="90"> | <img src="docs/sprites/estagio-mago-livro.png" alt="mago: Cajado e grimório" width="90"> | <img src="docs/sprites/estagio-mago-arcano.png" alt="mago: Cajado astral e tomo arcano" width="90"> |
| **Cajado de madeira**<br>nível 12 | **Cajado de cristal**<br>nível 13 | **Cajado e grimório**<br>nível 14 | **Cajado astral e tomo arcano**<br>nível 15 |

### Dragão: das escamas à chama ancestral

Depois do mago, ele vira dragão. Ganha asas, aprende a soltar fogo e termina
com coroa e chama ancestral — o **nível 19**, último desta jornada.

|  |  |  |  |
| :---: | :---: | :---: | :---: |
| <img src="docs/sprites/estagio-dragao.png" alt="dragão: Escamas e pequenos chifres" width="90"> | <img src="docs/sprites/estagio-dragao-asas.png" alt="dragão: Asas despertas" width="90"> | <img src="docs/sprites/estagio-dragao-fogo.png" alt="dragão: Sopro de fogo" width="90"> | <img src="docs/sprites/estagio-dragao-ancestral.png" alt="dragão: Coroa e chama ancestral" width="90"> |
| **Escamas e pequenos chifres**<br>nível 16 | **Asas despertas**<br>nível 17 | **Sopro de fogo**<br>nível 18 | **Coroa e chama ancestral**<br>nível 19 |

Na janelinha, você acompanha o **nível**, a **subfase**, a barra de progresso e
quantas calorias faltam para a próxima evolução. Ao chegar ao fim, aparece
*Evolução completa*. Ele ainda precisa comer para continuar vivo.

Quer conferir os números? A [tabela de evolução](#evolução) mostra o caminho todo.

---

## Instalar

Não precisa saber programar. São três passos.

### 1. Baixe o arquivo do seu computador

Vá em **[Downloads (Releases)](../../releases/latest)** e baixe **um** arquivo:

| Se você usa | Baixe o arquivo que termina em |
| --- | --- |
| **Mac com chip Apple** (M1, M2, M3, M4) | **`-arm64.dmg`** |
| **Mac Intel** | **`-x64.dmg`** |
| **Windows** (a maioria dos PCs) | **`-win.zip`** |
| **Windows em ARM** | **`-arm64-win.zip`** |
| **Ubuntu / Linux Mint / Debian** | **`_amd64.deb`** |
| **Ubuntu / Debian em ARM** | **`_arm64.deb`** |

> A v0.5.0 traz só o `.zip` no Windows e só o `.deb` no Linux. Ela **não** tem o
> instalador `-Setup-<versão>.exe` nem o `.AppImage`. Em outra distribuição Linux,
> por enquanto, compile a partir do código (veja [Compilando do código](#compilando-do-código)).

Os nomes trazem o número da versão (por exemplo `Tokengotchi-0.5.0-arm64.dmg`),
que muda a cada lançamento — o que importa é a terminação.

No Mac, o menu Apple → *Sobre este Mac* diz qual arquivo baixar. Se aparecer
**Chip** Apple, use o `-arm64.dmg`. Se aparecer **Processador** Intel, use o
`-x64.dmg`.

No Windows, quase todo PC é x64: baixe o `-win.zip`. O `-arm64-win.zip` é só para
quando *Configurações → Sistema → Sobre* disser que o tipo de sistema é ARM.

### 2. Instale

**No Mac:** abra o arquivo `.dmg` que você baixou. Vai aparecer uma janela com o
bichinho e uma pasta chamada *Applications*. **Arraste o bichinho para cima dessa
pasta.** Pronto, pode fechar a janela.

**No Windows:** clique com o botão direito no `.zip` que você baixou → *Extrair
tudo…* e escolha uma pasta sua (por exemplo *Documentos\Tokengotchi*). Dentro
dela, dê dois cliques em **`Tokengotchi.exe`**. Não tem instalador: o app roda
dessa pasta, então não apague nem mova a pasta depois. Se quiser, crie um atalho
para o `Tokengotchi.exe`.

**No Ubuntu/Debian:** dê dois cliques no arquivo `.deb` e clique em *Instalar*.

### 3. Na primeira vez, seu computador vai desconfiar

Isso é esperado e **não é vírus**. Acontece porque publicar um app "carimbado" pela
Apple ou pela Microsoft custa uma assinatura anual paga, que este projeto não tem.
O código-fonte está todo aqui nesta página, aberto para qualquer um conferir.

**No Mac**, o app tem assinatura *ad-hoc* e **não é notarizado** pela Apple
(a notarização exige a conta paga de desenvolvedor). Por isso, na primeira vez, o
macOS avisa que não conseguiu verificar o app.

No **macOS 14 (Sonoma) ou anterior**:

1. Abra a pasta **Aplicativos**
2. Clique no **Tokengotchi** com o **botão direito** (ou segure `Control` e clique)
3. Escolha **Abrir**
4. No aviso que aparecer, clique em **Abrir** de novo

No **macOS 15 (Sequoia) ou mais novo**, o clique direito → *Abrir* não libera
mais o app. Faça assim:

1. Dê dois cliques no **Tokengotchi** em **Aplicativos**. No aviso, clique em
   **Concluído** (não em *Mover para o Lixo*)
2. Abra **Ajustes do Sistema → Privacidade e Segurança** (*System Settings →
   Privacy & Security*)
3. Role até a seção **Segurança**: vai aparecer uma linha dizendo que o
   Tokengotchi foi bloqueado. Clique em **Abrir Mesmo Assim** (*Open Anyway*)
4. Confirme em **Abrir Mesmo Assim** e digite sua senha (ou use o Touch ID) se
   pedir

Só precisa fazer isso **uma vez**. Depois ele abre normalmente com dois cliques.

> **Apareceu "o Tokengotchi está danificado e não pode ser aberto"?** Você tem um
> arquivo da v0.5.0 baixado antes da correção da assinatura. Apague esse app,
> baixe o `.dmg` de novo em **[Releases](../../releases/latest)** e siga os passos
> acima. Não é preciso usar o Terminal nem desligar nenhuma proteção do macOS.

**No Windows**, pode aparecer uma tela azul escrito *"O Windows protegeu o seu
computador"*.

1. Clique em **Mais informações**
2. Clique em **Executar assim mesmo**

Também só na primeira vez.

### Pronto! E agora?

O bichinho aparece **no canto superior direito da tela** e um ícone dele fica na
barra do sistema (perto do relógio). No menu desse ícone, em *Ler logs locais*,
marque as ferramentas que ele pode ler. Antes disso ele não abre esses arquivos.

- **Dar um nome a ele:** clique no nome dele no topo da janelinha, digite e
  aperte `Enter`. Também dá pelo menu do ícone, em *Renomear o bichinho…*.
- **A janela sumiu?** Clique no ícone dele perto do relógio e escolha
  *Mostrar bichinho*.
- **Quer que ele abra junto com o computador?** No mesmo menu, marque
  *Abrir no login*.
- **Como fecho de vez?** No mesmo menu, *Sair*. Fechar só a janelinha não desliga
  o bichinho.
- **Saiu versão nova?** Quando houver, aparece uma faixa no rodapé da janelinha
  com o botão *Baixar*. O app não se atualiza sozinho — o botão só abre a página
  de download.

> **Ele não some da barra do sistema?** É de propósito: o Tokengotchi não aparece
> na barra de tarefas nem no Dock, para não atrapalhar. Ele vive perto do relógio.

---

## Atualizando para uma versão nova

O app **não se atualiza sozinho**. Quando sair uma versão nova, é só instalar
por cima — do mesmo jeito que você instalou da primeira vez.

**Seu bichinho não se perde.** O nome, a idade, a saciedade e a geração ficam
guardados numa pasta separada do aplicativo, e instalar por cima não encosta
nela. Você continua com o mesmo bichinho e com as calorias que ele já acumulou.

> **Vindo da evolução antiga, com seis fases?** A forma passa a seguir a nova
> tabela de 19 níveis. Um antigo ancião pode aparecer como guerreiro, porque
> agora há cinco níveis de guerreiro antes dele. Nenhuma caloria nem geração
> é apagada; o que muda é o limite para alcançar cada forma.

| Sistema | O que fazer |
| --- | --- |
| **Mac** | Baixe o `.dmg` novo e arraste para *Applications* de novo. Ele pergunta se quer substituir — diga que sim. Se o aviso da primeira vez voltar, repita o [passo 3](#3-na-primeira-vez-seu-computador-vai-desconfiar). |
| **Windows** | Extraia o `-win.zip` novo (ou `-arm64-win.zip` num PC ARM) por cima da pasta antiga, substituindo os arquivos, e abra o `Tokengotchi.exe` dela. |
| **Ubuntu/Debian** | Dê dois cliques no `.deb` novo, ou `sudo dpkg -i tokengotchi_<versão>_amd64.deb` (`_arm64.deb` em ARM). |

**Feche o Tokengotchi antes de instalar** (menu do ícone perto do relógio →
*Sair*), instale, e abra de novo.

Se esquecer e instalar com o app aberto, ele avisa: aparece uma faixa dizendo
que a versão nova está instalada, com um botão *Sair*. Isso acontece porque o
app só deixa uma instância rodar por vez — abrir a versão nova enquanto a antiga
está na bandeja não substitui a que já está no ar. Saia e abra de novo.

O aviso aparece nos dois casos: ao **abrir** a versão nova com a antiga rodando,
e ao **arrastar para Aplicativos** por cima do app aberto. Neste segundo caso
ninguém abriu nada — os arquivos é que mudaram debaixo do processo, que segue
rodando o código antigo em memória. O app compara a versão instalada em disco
com a que está executando e percebe a troca em até 15 segundos.

Para conferir qual versão está rodando, o número aparece no menu do ícone.

> Para saber qual versão você tem, o número aparece no nome do arquivo que você
> baixou. A versão mais recente está sempre em
> **[Releases](../../releases/latest)**.

---

## Para quem programa

O resto deste README é a parte técnica: como o app lê cada ferramenta, como rodar
a partir do código e como contribuir.

### Compilando do código

Se preferir não baixar um binário pronto — o que é perfeitamente razoável:

```bash
git clone https://github.com/vitorjpr/tokengotchi.git
cd tokengotchi
mise trust && mise install
mise exec -- npm install

mise exec -- npm run dist:mac     # .dmg + .zip (x64 e arm64, separados)
mise exec -- npm run dist:win     # instalador .exe + .zip (x64 e arm64, separados)
mise exec -- npm run dist:linux   # .AppImage + .deb (x64 e arm64)
```

O build local gera também o instalador `-Setup-<versão>.exe` e o `.AppImage`,
mas nem toda versão publicada os traz: a v0.5.0 saiu só com os `.zip` do Windows
e os `.deb` do Linux. A página de [Releases](../../releases/latest) mostra o que
cada versão tem.

Os três compilam a partir de qualquer sistema — o electron-builder baixa a
toolchain do NSIS sozinho, então o instalador do Windows sai até de um Mac. Ainda
assim, o caminho mais confiável é deixar o workflow `release.yml` compilar cada
sistema no runner nativo, porque cross-compilar produz o artefato mas não prova
que ele abre.

## Setup com mise

O ambiente é gerenciado por [mise](https://mise.jdx.dev). O `mise.toml` na raiz fixa
o Node LTS 22 (o Electron 43 exige Node 20+).

```bash
mise trust              # só na primeira vez, mise exige confiar no config
mise install            # instala o Node 22 declarado no mise.toml
mise exec -- node --version
```

Tasks disponíveis (`mise tasks` lista todas):

```bash
mise run test           # selftest — não precisa de npm install
mise run doctor         # diagnóstico das fontes, últimas 48h
mise run doctor 720     # últimos 30 dias
mise run start          # sobe o app (alias: mise run dev)
mise run show           # traz a janela de volta se ela sumiu
mise run status         # estado do bichinho em JSON
```

## Rodando

```bash
mise exec -- npm install
mise run start
```

Antes disso, vale rodar o diagnóstico para ver o que o app enxerga na sua máquina:

```bash
mise run doctor         # últimas 48h
mise run doctor 720     # últimos 30 dias
```

Ele lista cada fonte, se você já autorizou a leitura, se o diretório existe,
quantos arquivos encontrou e quantos tokens conseguiu ler. Fonte sem consentimento
não é aberta. Quem já tinha `"enabled": true` sem o campo `consented` segue
autorizado. Caminho fora da lista permitida aparece como ignorado. Se alguma
linha vier com `✗`, dá para ajustar o caminho na config (veja abaixo) — desde que
continue dentro da pasta daquela ferramenta. Nada quebra por causa disso.

Para gerar um `.app` de verdade: `mise exec -- npm run dist` (usa electron-builder, baixa ~200 MB na primeira vez).

## Deixando rodando todo dia

No **macOS** e no **Windows**, o menu da bandeja tem **Abrir no login** (checkbox).
Ligado, o sistema sobe o bichinho a cada login, já escondido.

No **Linux** o item não aparece: o Electron não implementa item de login nessa
plataforma, e um checkbox que não faz nada é pior que nenhum. Use o autostart do
seu ambiente — normalmente um `.desktop` em `~/.config/autostart/`.

Um detalhe importante: rodando via `mise run start`, o item de login aponta para o
binário do Electron dentro de `node_modules/` — se você apagar ou reinstalar as
dependências, ele quebra. Para uso diário de verdade, gere o pacote:

```bash
mise exec -- npm run dist:mac     # ou dist:win / dist:linux
```

…instale o resultado no lugar definitivo (`/Applications` no macOS, uma pasta fixa
no Windows) e ligue o **Abrir no login** a partir dele.

### Só uma instância por vez

O app segura um *single instance lock*. Abrir de novo enquanto já existe um rodando
não cria um segundo processo — apenas revela a janela do que já está no ar. Isso
evita dois processos disputando a porta 4736 e escrevendo no mesmo `cursors.json`,
o que corromperia a contagem em silêncio.

### Perdeu a janela?

Ela não aparece no Dock nem na barra de tarefas, então some de vez quando você
esconde ou minimiza. O ícone da bandeja é o caminho normal de volta (**Mostrar
bichinho**), mas numa tela larga ele é fácil de perder. Pelo terminal:

```bash
mise run show
```

## Como ele come

Cada token vale um número de calorias diferente, na mesma proporção do custo real:

| token | peso |
| --- | --- |
| saída | 4× |
| entrada | 1× |
| escrita de cache | 1,25× |
| leitura de cache | 0,1× |

- 4.000 calorias = 1 ponto de saciedade (de 0 a 100)
- Sem comer, perde 6 pontos de saciedade por hora → ~17h para esvaziar
- Barriga vazia, perde 1,5 ponto de saúde por hora → mais ~67h até morrer
- Acima de 50 de saciedade, recupera 6 pontos de saúde por hora
- 20 minutos sem token nenhum e ele dorme

Somando os dois, a vida máxima é de **~83 horas** — 3 dias e 11 horas.

Na prática: uma sessão decente de Claude Code enche a barriga. Uma noite fora
esvazia a barriga sem cobrar saúde, e ele te recebe faminto de manhã. **O fim de
semana ele atravessa vivo**, mesmo que o computador fique no trabalho: quem
desliga na sexta às 18h reencontra o bichinho na segunda de manhã fraco e
pálido, por volta de 30 de saúde, e uma sessão de trabalho o recupera. Quem
sumir de verdade — uma viagem, uma semana de férias — perde o bicho. Quando
morre, o botão laranja choca um novo ovo e a geração sobe.

O tempo passa mesmo com o app fechado — ele calcula o decaimento pelo relógio ao abrir,
com teto de 7 dias.

### Geração

O número ao lado do nome (`·1`, `·2`, …) é a **geração**: quantos bichinhos já
passaram por aí. Ele começa em 1 e sobe toda vez que um morre e você choca um ovo
novo. Não é um identificador fixo do bichinho atual.

### Nome

O bichinho nasce como *Tokengotchi* e pode ser renomeado a qualquer momento:
clique no nome no alto da janela, ou use *Renomear o bichinho…* no menu da bandeja.
O nome fica salvo no `pet.json` e sobrevive a reinícios.

Nome em branco volta ao padrão. Espaços das pontas são aparados, espaços repetidos
viram um só, quebras de linha viram espaço e o limite é 18 caracteres — a janela
tem 250px e um nome maior estouraria o cabeçalho. Acentos são preservados.
Chocar um ovo novo devolve o nome padrão, porque é outro bichinho.

### Evolução

`ovo → broto → filhote → jovem → adulto → guerreiro → ancião → mago → dragão`.

Cada subfase conta como um nível. A evolução usa as **calorias acumuladas na
vida**, não a saciedade atual nem a contagem de tokens do dia. Os equipamentos
são automáticos e visuais: não alteram os pesos dos tokens, a fome ou a saúde.

A partir da entrada no guerreiro, cada salto custa aproximadamente **50% mais**
que o anterior, com arredondamento para milhões. Por exemplo: adulto → guerreiro
custa 45 milhões; a faca exige mais 68 milhões; a espada, mais 102 milhões.
A coluna da direita mostra esse esforço adicional, não um novo total.

| Nível | Forma | Subfase | Calorias acumuladas | Calorias desde o nível anterior |
| --- | --- | --- | ---: | ---: |
| 1 | ovo | Primeiros passos | 0 | — |
| 2 | broto | Uma nova vida | 250.000 | 250.000 |
| 3 | filhote | Descobrindo o mundo | 2.000.000 | 1.750.000 |
| 4 | jovem | Pronto para explorar | 10.000.000 | 8.000.000 |
| 5 | adulto | O começo da aventura | 40.000.000 | 30.000.000 |
| 6 | guerreiro | Sem armas | 85.000.000 | 45.000.000 |
| 7 | guerreiro | Faca | 153.000.000 | 68.000.000 |
| 8 | guerreiro | Espada | 255.000.000 | 102.000.000 |
| 9 | guerreiro | Espada e escudo | 408.000.000 | 153.000.000 |
| 10 | guerreiro | Machado | 638.000.000 | 230.000.000 |
| 11 | ancião | Sabedoria ancestral | 983.000.000 | 345.000.000 |
| 12 | mago | Cajado de madeira | 1.501.000.000 | 518.000.000 |
| 13 | mago | Cajado de cristal | 2.278.000.000 | 777.000.000 |
| 14 | mago | Cajado e grimório | 3.444.000.000 | 1.166.000.000 |
| 15 | mago | Cajado astral e tomo arcano | 5.193.000.000 | 1.749.000.000 |
| 16 | dragão | Escamas e pequenos chifres | 7.817.000.000 | 2.624.000.000 |
| 17 | dragão | Asas despertas | 11.753.000.000 | 3.936.000.000 |
| 18 | dragão | Sopro de fogo | 17.657.000.000 | 5.904.000.000 |
| 19 | dragão | Coroa e chama ancestral | 26.513.000.000 | 8.856.000.000 |

Os limites ficam em `STAGES`, em `src/main/pet.js`. Saves existentes preservam
as calorias e a geração; a forma é recalculada na nova tabela (um antigo ancião
pode voltar a guerreiro). Chocar um ovo reinicia a evolução. A palidez continua
acompanhando a saúde em todas as formas.

## Como ele lê cada ferramenta

| Fonte | O que é lido | Precisão |
| --- | --- | --- |
| Claude Code | `~/.claude/projects/**/*.jsonl`, campo `message.usage` de cada resposta | exata |
| Codex CLI | `~/.codex/sessions/**/*.jsonl`, eventos `token_count` (usa o delta do total acumulado) | exata |
| Grok CLI | `~/.grok/**`, qualquer objeto de usage reconhecível | depende da versão |
| Cursor | mudanças nos arquivos de estado do Cursor (caminho por sistema, ver abaixo) | **estimativa** |

No Codex, `input_tokens` **já inclui** `cached_input_tokens` (convenção da OpenAI:
`total_tokens === input_tokens + output_tokens`), e `reasoning_output_tokens` é
subconjunto de `output_tokens`. O parser desconta o cache do input antes de pesar —
sem isso o cache seria contado duas vezes, e a 1× em vez de 0,1×. O Claude Code é o
oposto: lá os campos são disjuntos. Por isso o Codex tem normalização própria
(`normalizeCodexUsage` em `src/main/sources.js`).

O Cursor não escreve contagem de tokens em disco em formato aberto, então ele é
creditado por atividade: cada alteração detectada nos arquivos de estado vale
~1.800 tokens estimados, no máximo um evento a cada 45s. Se quiser precisão em vez
de estimativa, desligue a fonte na config e use o endpoint abaixo.

Os caminhos do Cursor em `config/default-sources.json` cobrem os três sistemas —
`~/Library/Application Support/Cursor` no macOS, `~/AppData/Roaming/Cursor` no
Windows e `~/.config/Cursor` no Linux. Raízes que não existem são ignoradas em
silêncio, então a mesma config serve para todo mundo. **Só os caminhos de macOS
foram verificados numa máquina real**; os de Windows e Linux seguem a convenção do
VS Code, do qual o Cursor é um fork. Rode `mise run doctor` no seu sistema para
confirmar — se vier `✗`, corrija na config e mande um PR.

A leitura é incremental: o app guarda o offset de cada arquivo, então reiniciar não
faz o bichinho comer duas vezes. Na primeira execução — e na primeira varredura
depois que você autoriza uma fonte — ele só marca a posição atual dos logs.
Ninguém nasce com meses de histórico na barriga.

### Privacidade das fontes

Claude Code, Codex, Grok e Cursor nascem **desligados** numa instalação nova
(`"enabled": false` e `"consented": false`). O checkbox *Ler logs locais* no
menu da bandeja grava `"consented": true` no `sources.json`. Com
`"consented": false` o app não abre os arquivos.

Na atualização, um `sources.json` que já tinha `"enabled": true` e **não** tem
o campo `consented` continua lendo. Esse config antigo vale como consentimento:
não é preciso marcar de novo na bandeja. Os cursores já gravados seguem de
onde pararam.

O que fica em disco sobre a leitura é o `cursors.json`: offset, data de
modificação e totais de tokens já vistos. O texto das conversas não é copiado.

Os `roots` não podem apontar para qualquer pasta. A lista permitida está em
`BUILTIN_ROOT_ALLOWLIST`, em `src/main/sources.js`, e é repetida em
`config/default-sources.json`. Um root fora dela — `~/.ssh`, `/etc`, a pasta do
usuário, um `..` que escape, ou um link saindo da pasta permitida — é ignorado.
O `rootAllowlist` do seu `sources.json` só pode **apertar** essa lista.

## Alimentando de fora (qualquer ferramenta)

O app sobe um servidor local em `127.0.0.1:4736`. Cada rota de controle exige o
segredo compartilhado de `ingest.token` no header `Authorization: Bearer`.
Sem esse header, `/feed` não alimenta o bichinho, e `/status`, `/show` e
`/hide` respondem 401. Na primeira execução o app gera o segredo (64
caracteres hexadecimais), grava no `sources.json` da pasta de dados e
restringe o arquivo à leitura do seu usuário. O `token` vazio do
`config/default-sources.json` é só o espaço reservado — não é uma senha.

```bash
# $TOKEN é o ingest.token do sources.json (ou a variável TOKENGOTCHI_TOKEN)
curl -s localhost:4736/feed \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"source":"grok","input_tokens":800,"output_tokens":1200}'
curl -s localhost:4736/status -H "Authorization: Bearer $TOKEN"
curl -s localhost:4736/show   -H "Authorization: Bearer $TOKEN"   # revela a janela
curl -s localhost:4736/hide   -H "Authorization: Bearer $TOKEN"   # esconde de novo
```

O segredo fica no `sources.json` da pasta de dados: no macOS,
`~/Library/Application Support/Tokengotchi/`; no Linux, `~/.config/Tokengotchi/`
ou `~/.config/tokengotchi/`; no Windows, `%APPDATA%\Tokengotchi\`. O
`hooks/feed.sh` procura nesses caminhos. A variável `TOKENGOTCHI_TOKEN` tem
prioridade sobre o arquivo. A porta, se não for a padrão, sai de `ingest.port`
ou de `TOKENGOTCHI_PORT`. Para apontar outro arquivo, use `TOKENGOTCHI_SOURCES`.

Há limite de taxa, com baldes separados: tentativas sem segredo não consomem
a cota do hook autenticado. Acima do limite a resposta é HTTP 429 e o
bichinho não muda. Uma contagem negativa, fracionária ou acima de 100 milhões
de tokens num campo é recusada.

Para desligar o servidor por completo, em `sources.json`:

```json
"ingest": { "enabled": false, "port": 4736, "token": "" }
```

O `/status` também mostra a evolução: `level` e `totalLevels` indicam o nível
atual e o total; `stage`, `stageLabel` e `stagePhase` identificam a forma e a
subfase; `stageProgress` vai de 0 a 1; `nextStageLabel` e `caloriesToNext`
mostram o próximo destino e quanto falta. No último nível, o progresso é 1,
o próximo destino é `null` e faltam zero calorias.

O `/status` devolve o mesmo estado que a janela recebe, incluindo `version`
(a versão em execução), `update` (aviso de versão nova) e `pendingVersion`
(versão instalada em disco diferente da que está rodando). É por onde se
descobre, em um comando, por que uma faixa de atualização está aparecendo:

```bash
curl -s localhost:4736/status -H "Authorization: Bearer $TOKEN" \
  | python3 -m json.tool | grep -E "version|update|pending"
```

Se a porta 4736 já estiver ocupada, o app avisa no console e segue comendo dos logs
normalmente — só o servidor fica fora. Dá para mudar em `ingest.port` no `sources.json`.

Tem um atalho em `hooks/feed.sh`. A fonte só aceita letras, dígitos e `._-`;
os números só aceitam dígitos. O JSON é montado no Python e enviado com o
segredo lido do ambiente ou do `sources.json` — esses valores não entram em
string de comando do shell. Precisa de `python3` (já vem no macOS).

```bash
chmod +x hooks/feed.sh
./hooks/feed.sh cursor 800 1200
```

Para plugar no Claude Code como hook, em `~/.claude/settings.json`:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "/caminho/para/tokengotchi/hooks/feed.sh claude-code 0 1500" }
        ]
      }
    ]
  }
}
```

(Não é necessário para o Claude Code — ele já é lido direto do disco. Serve de modelo
para qualquer outro agente que tenha hooks.)

## Aviso de versão nova

Ao abrir, e depois a cada 24h, o app consulta o endpoint público de releases do
GitHub e mostra uma faixa no rodapé da janela se houver versão mais nova. O item
também aparece no menu da bandeja. **Não há atualização automática**: o botão só
abre a página de download.

A consulta de versão envia ao GitHub os dados normais de uma conexão HTTP, como o IP e o User-Agent (`Tokengotchi/<versão>`).

Para desligar, em `sources.json`:

```json
"updates": { "enabled": false, "checkIntervalHours": 24 }
```

Com `enabled: false`, o app desativa a consulta de versão. Sem rede, atrás de proxy ou com
o GitHub fora do ar, a checagem falha em silêncio e o app segue normal.

Releases marcados como rascunho ou pré-lançamento são ignorados. A comparação é
numérica por campo, não alfabética — `0.10.0` é corretamente maior que `0.9.0`.

## Configuração

Na primeira execução, o app copia `config/default-sources.json` para a pasta de
dados do usuário, que muda conforme o sistema:

| Sistema | Caminho |
| --- | --- |
| macOS | `~/Library/Application Support/Tokengotchi/` |
| Windows | `%APPDATA%\Tokengotchi\` |
| Linux | `~/.config/Tokengotchi/` |

O menu da bandeja tem **Abrir pasta de dados**, que leva direto ao lugar certo.

Edite esse arquivo para corrigir caminhos ou mudar a porta. Para autorizar uma
fonte à mão, ponha `"consented": true` e `"enabled": true`. Para pausar,
`"enabled": false` basta — o consentimento continua gravado. Quem atualiza a
partir de um config só com `"enabled": true` (sem `consented`) não precisa
marcar a bandeja de novo: essa fonte segue ligada. Raiz fora da lista
permitida é ignorada; o `mise run doctor` mostra quais.

Junto dele ficam `pet.json` (o bichinho) e `cursors.json` (a posição de leitura dos
logs — offset e totais, não o texto). Apagar o `pet.json` é o botão de reset
definitivo.

## Estrutura

```
src/main/main.js      janela, tray, loop de varredura a cada 8s
src/main/sources.js   leitura incremental dos logs + parsers por ferramenta
src/main/pet.js       fome, saúde, evolução, persistência
src/main/ingest.js    servidor HTTP local autenticado (/feed, /status, /show, /hide)
src/main/updates.js   checagem de versão nova e detecção
                      de bundle trocado sob o processo em execução
src/renderer/         a janelinha: pixel art em canvas + medidores
src/main/remote-collector.js  coleta do Codex para o servidor opcional
server/               API opcional de estado, eventos e imagem
integrations/esp32/   guia para firmware e tela de qualquer placa ESP32
integrations/legacy-clock/  adaptador de compatibilidade para painéis antigos
config/               fontes padrão, copiadas para o Application Support na 1ª vez
hooks/feed.sh         atalho autenticado para alimentar via hook de qualquer ferramenta
scripts/ingest-call.js  status/show/hide com o segredo, usado pelas tasks do mise
scripts/doctor.js     diagnóstico das fontes
scripts/selftest.js   testes das regras e dos parsers (mise run test)
scripts/make-icon.js  gera build/icon.png a partir de pixel art, sem dependências
scripts/make-sprites.js  renderiza docs/sprites/*.png chamando o sprite.js real
build/icon.png        ícone do app (1024x1024), consumido pelo electron-builder
docs/sprites/         imagens do README, geradas — não editar à mão
mise.toml             Node 22 + tasks do projeto
```

As imagens do README não são desenhos separados: `scripts/make-sprites.js` carrega
o `src/renderer/sprite.js` de verdade e chama o mesmo `draw()` que o app usa, contra
um canvas 2D falso que grava os `fillRect` num buffer. Se o sprite mudar no app, as
imagens são regeneradas com `mise run sprites`. O script percorre `STAGES`
para gerar uma imagem por nível, uma faixa de cada família nova (`guerreiro.png`,
`mago.png` e `dragao.png`) e o panorama das nove formas (`evolucao.png`).
Sempre regenere e inclua os PNGs no commit quando a arte mudar.

Nenhuma dependência além do Electron.

## Política de atualização do Electron

O `package.json` usa `^43.4.1`, ou seja, `npm install` pega patches e minors da linha
43 sozinho, mas **nunca troca de major**. Trocar de major é decisão manual.

Isso existe porque ficar parado sai caro. O projeto nasceu no Electron 31 (build de
2024) e, ao ser instalado em 2026, o macOS passou a classificar aquele binário como
malware e apagá-lo logo após a extração — o app simplesmente não abria. O `npm audit`
concordava por outro caminho: todo Electron ≤ 40.10.2 estava marcado como
vulnerabilidade de severidade alta, com dezenas de CVEs.

Recomendação: revisar a major uma vez por trimestre.

```bash
mise exec -- npm audit           # tem que dizer "found 0 vulnerabilities"
mise exec -- npm outdated        # mostra se saiu major nova
```

Ao subir de major, rode `mise run test` e depois `mise run start` e confira as três
coisas que mais quebram entre majors do Electron: a janela sem moldura/transparente,
o ícone da bandeja e o `preload.js` com `contextIsolation`.

## Desenvolvimento

```bash
mise run test           # selftest: parsers, leitura incremental, ciclo de vida
mise run doctor 720     # o que o app enxerga na sua máquina
mise run start          # sobe em modo dev
mise run icon           # regenera build/icon.png a partir da arte em scripts/make-icon.js
mise run sprites        # regenera as imagens do README a partir do sprite.js real
```

O CI (GitHub Actions) roda `mise run test` e `mise run doctor` a cada push e PR.
O selftest não precisa do Electron nem de `npm install` — só de Node.

Ao mexer nos parsers, adicione um caso em `scripts/selftest.js` com o formato **real**
do log (um trecho colado do arquivo de verdade), não com um formato imaginado. Foi
assim que apareceu o bug de contagem dupla do Codex.

Ao mexer na evolução, ajuste `STAGES` em `src/main/pet.js`, o desenho em
`src/renderer/sprite.js` e as galerias e os limites deste README. Rode
`mise run test` para conferir os limites, o custo crescente e a preservação
dos saves; depois `mise run sprites` e confira as imagens geradas. Cada salto
deve exigir mais calorias que o anterior.

### Lançando uma versão

O procedimento está em **[RELEASING.md](RELEASING.md)**. Em resumo: suba a versão
com `npm version`, commite e empurre uma tag `vX.Y.Z` — o GitHub compila nos três
sistemas e publica o release sozinho. Não crie o release pela interface.

## Detalhes chatos

- A janela é sem moldura e arrastável por qualquer parte que não seja botão.
- O app não aparece no Dock nem na barra de tarefas, só na bandeja do sistema. Fechar a janela não mata o processo — use `Sair` no menu da bandeja, ou `mise run show` para trazer a janela de volta.
- O ícone da bandeja é monocromático no macOS (*template image*, que o sistema inverte conforme o tema) e colorido no Windows e no Linux, que não suportam esse recurso e desenhariam um quadrado preto invisível em bandeja escura.
- O app lê os logs no computador e a API de alimentação local escuta em `127.0.0.1`. Com a [sincronização opcional](server/README.md) habilitada, o desktop envia o estado visual e as contagens configuradas ao servidor.
