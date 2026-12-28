# Simplix — landing page

Site estático bilíngue. Sem build, sem dependência de npm.
Abrir `index.html` já funciona; para publicar, suba a pasta inteira.

```
index.html          página em português  (/)
en/index.html       página em inglês     (/en/)
css/simplix.css     sistema visual, compartilhado
js/simplix.js       malha do hero, grade de trabalhos, formulário
assets/logo.png     logomarca (pintada por máscara CSS)
prints/             capturas dos trabalhos — ver prints/LEIA-ME.txt
prints/_originais/  prints antes do corte da cromagem do navegador
```

## Os dois idiomas

Páginas separadas de propósito, não um botão que reescreve o texto:
assim o Google indexa as duas e não existe piscada ao trocar. As duas
se apontam por `hreflang`, e o seletor PT/EN fica na barra do topo.

**Ao mudar um texto, mude nos dois arquivos.** O que está em HTML é por
página; o que o JS escreve (descrições dos trabalhos, mensagens de erro
e de envio do formulário) vive no objeto `COPY` em `js/simplix.js`, com
uma entrada `pt` e uma `en`.

O idioma vem do `lang` do `<html>`. O `data-base` do `<html>` resolve o
caminho dos arquivos para a página que está em subpasta.

## Formulário

Envia para `contato@simplix.digital` via [FormSubmit](https://formsubmit.co),
sem backend. A versão em inglês marca o assunto com `(EN)` e manda um campo
`Language`, para o time saber em que idioma responder.

**Na primeira submissão em produção o FormSubmit manda um e-mail de ativação
para contato@simplix.digital: é preciso clicar no link uma vez.** Depois
funciona sozinho.

Para esconder o endereço do HTML, troque a URL pelo token que o FormSubmit
gera após a ativação, nos dois HTMLs (`action`) e em `js/simplix.js`
(endpoint `/ajax/`).

## Prints

Cada trabalho procura `prints/<nome>.jpg` (ou `.webp`, `.png`, `.jpeg`).
Faltando o arquivo, o card mostra a placa "imagem em breve" e a página não
quebra. Os nomes esperados estão em `prints/LEIA-ME.txt`.

Capture sem a cromagem do navegador: F11 antes do print, ou a captura de
página inteira do DevTools. Os prints enviados vinham com a barra de
favoritos pessoal visível e foram aparados em 74px.

## Hero

A malha é desenhada em `<canvas>`: rotas ortogonais entre nós, com pulsos
percorrendo elas. Pausa quando sai da tela ou a aba perde o foco, e sob
`prefers-reduced-motion` desenha só os traços, parados.

## Publicar

Qualquer host estático: Vercel, Netlify, GitHub Pages, hospedagem comum.
Não há etapa de build — é só servir a raiz. A pasta `en/` vira `/en/`.
