# Site do Airsoft Arena (pré-lançamento)

Página única, sem framework e sem build: `index.html`, `estilo.css`, `site.js` e `img/`.

## Ver no computador
Abra o `index.html` no navegador, ou sirva a pasta: `npx serve .`

## Publicar
Qualquer hospedagem de site estático serve (Vercel, Netlify, GitHub Pages). Na Vercel: importe o repositório e confirme, sem configurar nada.

## Lista de espera
Em `site.js`, preencha `LISTA_URL` com o endereço de um serviço que aceite POST com JSON (por exemplo, Formspree). Vazio, o formulário só avisa que a lista abre em breve e não guarda nada.

## Pendências
- Trocar as capturas de `img/fotos/` pelas do visual novo do jogo, em alta resolução, quando o polimento terminar.
- Foto de cada arena (hoje só o Campo de Speed tem; as outras usam um degradê).
- Trailer em vídeo no topo, gravado da abertura do jogo.
- Links das redes sociais e do Discord no rodapé.
