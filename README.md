# Simplix — landing page

Site estático. Sem build, sem dependência de npm.
Abrir `index.html` já funciona; para publicar, suba a pasta inteira.

```
index.html          a página
css/simplix.css     o sistema visual
js/simplix.js       motor split-flap, trilho, formulário
assets/logo.png     logomarca (pintada por máscara CSS)
prints/             capturas dos produtos — ver prints/LEIA-ME.txt
```

## Formulário

Envia para `contato@simplix.digital` via [FormSubmit](https://formsubmit.co) —
sem backend. **Na primeira submissão em produção o FormSubmit manda um e-mail
de ativação para contato@simplix.digital: é preciso clicar no link uma vez.**
Depois disso funciona sozinho.

Para esconder o endereço do HTML, troque a URL pelo token que o FormSubmit
gera após a ativação, em `index.html` (`action`) e em `js/simplix.js`
(endpoint `/ajax/`).

## Prints

Cada produto procura `prints/<nome>.png` (ou `.jpg`, `.jpeg`, `.webp`).
Faltando o arquivo, o card cai num fallback tipográfico — a página não quebra.
Os nomes esperados estão em `prints/LEIA-ME.txt`.

## Publicar

Qualquer host estático serve: Vercel, Netlify, GitHub Pages, hospedagem comum.
Não há etapa de build — é só servir a raiz.
