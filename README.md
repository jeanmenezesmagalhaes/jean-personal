# Jean Menezes · Guia técnico

Portfólio estático inspirado no macOS. Os arquivos servidos estão em `dist/`. O site usa HTML, CSS e JavaScript sem framework, dependências npm ou credenciais. O Spotify requer internet.

## Executar localmente

Use Python 3 para gerar a versão inglesa e servir os arquivos. Node.js é usado apenas na verificação de sintaxe.

```sh
python3 english.py
for file in dist/*.js; do node --check "$file" || exit 1; done
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Abra [português](http://127.0.0.1:8080/?lang=pt) e [inglês](http://127.0.0.1:8080/en.html?lang=en). O servidor local precisa do `.html`; no GitHub Pages as URLs ficam limpas (`/` e `/en`). Teste a detecção automática numa janela privada sem parâmetros.

## Onde editar

| Arquivo | Responsabilidade |
| --- | --- |
| `dist/index.html` | Estrutura, símbolos SVG, controles, URL da playlist em `#playlistLink` e ordem dos scripts |
| `dist/desktop.js` | `routes` para links, `profile` para biografia, `projects` para Sidemed, `render()` para cada seção e `safariContent()` para redes e playlist |
| `dist/style.css`, `dist/systems.css` | Estilos base e ajustes macOS. Confira a cascata, os estados de foco e as media queries |
| `dist/genie.js`, `dist/genie.css` | Animação de minimizar, miniaturas, restauração e preferência de movimento reduzido |
| `dist/player.js` | Controle do iframe Spotify, pausa, reprodução, capa e título via oEmbed |
| `dist/locale.js`, `english.py` | Escolha de idioma e geração dos arquivos em inglês |

## Fluxo para Claude ou outro colaborador

1. Leia este guia e revise o diff local. Edite os arquivos em português e o dicionário em `english.py`. O gerador substitui textos literais em ordem. Se alterar uma frase, atualize a chave correspondente. Evite padrões que possam atingir URLs, identificadores ou marcação.
2. Rode `python3 english.py`. Os arquivos `dist/en.html` e `dist/en-*.js` são sobrescritos. Inclua os resultados no mesmo commit. Revise a tradução de menus, mensagens de erro, títulos e rótulos de acessibilidade.
3. Mantenha `genie.js`, `desktop.js` e `player.js` nessa ordem com `defer`. Os scripts compartilham o escopo global. A primeira tela deve abrir em Sobre mim. O menu Apple dá acesso às redes. O Tom aparece como projeto secreto.
4. A opção de idioma na URL prevalece sobre a chave `lang` em localStorage. Sem preferência, a entrada principal usa português para navegadores em português e inglês para os demais. A troca recarrega a página e interrompe a música.
5. Em `audience`, mantenha somente as contagens manuais de LinkedIn e X. GitHub leva ao perfil sem buscar seguidores. Ao alterar números, revise também a tradução.
6. A janela Safari permanece montada entre rotas. Atualize somente `.view` durante a navegação. Recriar o iframe interrompe o som. O widget e o cartão compartilham um controlador. O Spotify pode mostrar avisos ou limitar a duração do áudio. A página do Safari mostra só o player do Spotify, sem cartão de prévia. Ao tocar, o widget troca a capa pela da faixa atual e mostra a notificação "Tocando agora". Ao trocar de playlist, revise também o nome e os rótulos de acessibilidade.
7. Escape entrada de busca com `escapeHTML`. Para dados externos, use `textContent`. Não inclua tokens no código entregue ao navegador.

## Verificação e publicação

- Teste as larguras de 320, 393, 768 e 1366 pixels. Verifique rolagem, Dock, legenda escura, controles centralizados, foco via Tab e menus sem sobreposição.
- Abra Safari, teste play e pausa, mude de seção e confira a música. Minimize, restaure, maximize e feche a janela. Recarregue para conferir a abertura de Sobre mim.
- Confirme os links sociais, o e-mail, a história da Sidemed e o atalho do Tom nos dois idiomas. Verifique a página com o player indisponível.
- Execute `git diff --check` e confira `git status --short`. Publique o conteúdo de `dist/` em uma hospedagem estática por HTTPS. Preserve os caminhos relativos. O envio ao GitHub e a implantação do site são operações separadas.
