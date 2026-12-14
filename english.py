"""Generate the English static entry point and scripts from the Portuguese sources."""
from pathlib import Path
root=Path(__file__).resolve().parent/'dist'
pairs="""pt-BR|en-US
Jean Menezes, seus projetos de tecnologia e sua trajetória em produto, em uma área de trabalho inspirada no macOS.|Jean Menezes, his projects and his career in product through a macOS-inspired desktop.
Conheça Jean|Meet Jean
e cofundador da Sidemed|and Sidemed co-founder
Cofundador da|Co-founder of
Brasil|Brazil
Sobre mim|About me
Computador|Computer
Pastas pessoais|Personal folders
Projetos|Projects
2 projetos|2 projects
Projeto secreto|Secret project
projeto secreto|secret project
Uma pista para a próxima viagem|A clue for your next trip
Experiência|Experience
Minha trajetória|My career
Contato|Contact
Fale comigo|Get in touch
Redes sociais e música|Social profiles and music
Leia-me.txt|Readme.txt
Bloco de Notas|Notes
Lixeira|Trash
0 itens|0 items
Saúde|Health
A ideia nasceu com as enchentes de 2024 no Rio Grande do Sul. Hoje, a Sidemed é um passaporte de saúde digital.|The 2024 floods in Rio Grande do Sul inspired Sidemed, a digital health passport.
nova aba|new tab
Crio produtos digitais há mais de cinco anos. Por aqui, deixei uma pista sobre um|I’ve been building digital products for over five years. I left a clue here about a
Menu Apple|Apple menu
Redes sociais e menu Apple|Social profiles and Apple menu
Arquivo|File
>Ir<|>Go<
Janela|Window
Ajuda|Help
Conexões|Connections
Buscar no Spotlight|Search Spotlight
Central de Controle|Control Center
Data e hora|Date and time
Favoritos|Favorites
Na mesa|Desktop
Mostrar barra lateral|Show sidebar
Mostrar janela|Show window
Minimizar|Minimize
Restaurar|Restore
Maximizar|Maximize
Busca do Spotlight|Spotlight search
Nenhum resultado. Tente “Sidemed”, “Contact” ou “GitHub”.|No results. Try “Sidemed”, “Contact” or “GitHub”.
Nenhum resultado|No results
música ouvir trilha sonora playlist|music listen soundtrack playlist
produto tecnologia product manager design inteligência artificial|product technology product manager design artificial intelligence
currículo trabalho carreira formação|resume work career education
enchentes|floods
saúde inteligência artificial|health artificial intelligence
Tom viagens|Tom travel
2,6 mil seguidores|2.6K followers
64 seguidores|64 followers
Ver perfil|View profile
Minhas redes|My social profiles
Minha playlist no Spotify|My Spotify playlist
Minha playlist|My playlist
Abrir no Spotify|Open in Spotify
Carregando Spotify|Loading Spotify
Resultados da pesquisa|Search results
Resultados para|Results for
Meus projetos|My projects
Tem uma pista nesta pasta. Pode abrir.|There’s a clue inside. Take a look.
Uma mensagem para você|A message for you
Mascote do Tom|Tom’s mascot
Oi, eu sou o Tom.|Hi, I’m Tom.
Já sabe pra onde vai viajar?|Know where you’re going next?
O Jean me pediu pra guardar segredo, mas posso dar uma pista. Na sua próxima viagem, tudo começa com uma conversa.|Jean asked me to keep a secret, but here’s a clue. Your next trip starts with a conversation.
Conhecer o Tom|Meet Tom
Trabalho há mais de cinco anos com produtos digitais nas áreas de saúde, SaaS e inteligência artificial. Hoje sou Senior Product Manager na Konnect Insights.|I’ve spent over five years building digital products in healthcare, SaaS and AI. I’m currently a Senior Product Manager at Konnect Insights.
Como nasceu a Sidemed|How Sidemed started
Em maio de 2024, muitas famílias de Canoas perderam exames e receitas nas floods do Rio Grande do Sul. Foi daí que nasceu a ideia da Sidemed. Cofundei a empresa para que as pessoas pudessem levar seu histórico de saúde aonde fossem.|In May 2024, families in Canoas lost test results and prescriptions in the floods in southern Brazil. That’s why I co-founded Sidemed, so people could take their medical history wherever they go.
Ver no LinkedIn|View on LinkedIn
História da Sidemed|Sidemed’s story
Quer conversar sobre produto, tecnologia ou um projeto? Me escreva por e-mail ou pelo LinkedIn.|Want to talk about product, technology or a project? Email me or reach out on LinkedIn.
Copiar e-mail|Copy email
Copiado!|Copied!
E-mail selecionado|Email selected
Olá, visitante!|Hello, visitor!
Fique à vontade para explorar minha área de trabalho. Fiz deste site uma pequena área de trabalho para reunir as coisas que ando criando.|Welcome to my desktop. I built it to bring together the things I’ve been working on.
Na pasta Projects estão a Sidemed e uma pasta com um cadeado. Pode abrir, a pista é pra você.|In Projects you’ll find Sidemed and a locked folder. Go ahead and open it. The clue is for you.
E, se quiser trocar uma ideia, meu e-mail está em Contact.|If you’d like to chat, you’ll find my email in Contact.
A Trash está vazia.|The Trash is empty.
Mês anterior|Previous month
Próximo mês|Next month
DSTQQSS|SMTWTFS
Conectado à rede|Connected
Sem conexão de rede|Offline
Atalhos da Internet|Internet shortcuts
Barra de menus|Menu bar
Área de trabalho|Desktop
Abrir Song’s on me no Spotify|Open Song’s on me in Spotify
Fechar|Close
Voltar|Back
Avançar|Forward
Pesquisar no site|Search this site
Pesquisar|Search
Acesso rápido|Quick access
Windows minimizadas|Minimized windows
Cancelar carregamento|Cancel loading
Pausar|Pause
Reproduzir|Play
Toque em ▶ no player do Spotify para ouvir aqui.|Press ▶ in the Spotify player to listen here.
Switch to English|Mudar para português
title="English">EN|title="Português">PT
hreflang="en" href="en.html?lang=en"|hreflang="pt-BR" href="index.html?lang=pt"
 de '+short| '+short
 de '+now| '+now"""
for file in ['index.html','desktop.js','genie.js','player.js']:
    text=(root/file).read_text()
    for line in pairs.splitlines():
        before,after=line.split('|')
        text=text.replace(before,after)
    if file=='index.html':
        text=text.replace('lang="en-US"','lang="en"')
        for script in ['desktop','genie','player']:
            text=text.replace('src="'+script+'.js','src="en-'+script+'.js')
    (root/('en.html' if file=='index.html' else 'en-'+file)).write_text(text)
