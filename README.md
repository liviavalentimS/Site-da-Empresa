# VITA — Loja Online

> **Seu estilo. Sua vibe.**
> Moda para viver. Uma identidade, muitos estilos.

Site de e-commerce da **VITA**, uma marca de moda com área feminina e masculina. O projeto é uma **prévia demonstrativa** da loja: a vitrine, a sacola de compras e as páginas institucionais já funcionam, mas o pagamento, o frete e os pedidos reais ainda não foram configurados.

O site é feito só com **HTML, CSS e JavaScript puro**, sem frameworks e sem etapa de instalação ou build.

---

## Sumário

- [Status do projeto](#status-do-projeto)
- [O que o site tem](#o-que-o-site-tem)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Como rodar](#como-rodar)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Identidade visual](#identidade-visual)
- [Como funciona a sacola](#como-funciona-a-sacola)
- [Publicar na internet](#publicar-na-internet)
- [Pendências antes do lançamento](#pendências-antes-do-lançamento)
- [Problemas comuns](#problemas-comuns)
- [Tecnologias](#tecnologias)

---

## Status do projeto

🚧 **Em construção.** A loja está em fase de prévia.

| Parte | Situação |
| --- | --- |
| Layout e navegação | Pronto |
| Vitrine feminina e masculina | Pronto (com produtos de demonstração) |
| Sacola de compras | Pronta (funciona só na página, não salva ao recarregar) |
| Pagamento, frete e pedidos | **Não configurado** |
| Fotos e preços reais | **A definir** |
| Telefone e redes sociais | **Valores de exemplo, a trocar** |

---

## O que o site tem

Todas as seções ficam em uma única página (`index.html`), com menu fixo no topo que leva a cada uma delas.

- **Aviso no topo:** faixa azul informando que a loja está em construção.
- **Header fixo:** logo da VITA, menu de navegação e botão da sacola com contador de itens.
- **Hero:** título grande "SEU ESTILO. SUA VIBE.", botão para explorar a loja e o símbolo da marca.
- **Faixa em movimento:** slogans da VITA passando em loop.
- **Áreas Feminino e Masculino:** dois blocos grandes que levam para cada vitrine.
- **Vitrine Feminino:** calça, vestido, blusa, bolsa, brincos e faixa de cabelo.
- **Vitrine Masculino:** calça, camiseta, bermuda e boné.
- **New In:** espaço reservado para os lançamentos que ainda vão chegar.
- **Sobre a VITA:** a história da marca, o significado do nome (*vita* quer dizer "vida" em latim) e os valores em quatro blocos.
- **Atendimento:** telefone e links para Instagram, TikTok e Facebook.
- **Footer:** direitos reservados (o ano é atualizado automaticamente).
- **Sacola lateral:** painel que abre pelo lado direito, com itens, quantidades e subtotal.

O layout é **responsivo**: no celular, o menu quebra em linhas, os blocos viram uma coluna só e o painel da sacola ocupa a tela toda.

---

## Estrutura de pastas

```
Site-da-Empresa/
├── index.html        # estrutura e textos de todas as seções
├── style.css         # todo o visual do site
├── script.js         # produtos, vitrines e sacola
├── Logo da empresa.png
├── README.md
└── img/              # fotos dos produtos
    ├── calca-feminina.png
    ├── vestido-feminino.png
    ├── blusa-feminina.png
    ├── bolsa-feminina.png
    ├── brincos-feminino.png
    ├── faixa-feminina.png
    ├── calca-masculina.png
    ├── camiseta-masculina.png
    ├── bermuda-masculina.png
    └── bone-masculino.png
```

> Os três arquivos principais precisam ficar **na mesma pasta**, e a pasta `img` precisa ficar ao lado deles.

---

## Como rodar

Não precisa instalar nada.

1. Baixe ou clone o repositório:
   ```bash
   git clone https://github.com/liviavalentimS/Site-da-Empresa.git
   ```
2. Abra a pasta e dê dois cliques no `index.html`. Ele abre no navegador.
3. Para ver mudanças depois de editar, recarregue com **Ctrl + F5**.

As fontes vêm do Google Fonts, então é preciso estar **conectado à internet** para elas aparecerem. Sem conexão, o site usa uma fonte padrão do sistema.

---

## Como editar o conteúdo

### Produtos, nomes e preços

Tudo fica no começo do `script.js`, na lista `products`:

```js
const products = [
    { id: 1, name: "Calça VITA", desc: "Peça demonstrativa · feminino",
      price: 139.90, area: ["f"], img: "img/calca-feminina.png" },
    // ...
];
```

| Campo | Para que serve |
| --- | --- |
| `id` | Número único de cada produto. Não repita. |
| `name` | Nome que aparece no card. |
| `desc` | Descrição curta. |
| `price` | Preço em número, com ponto (`139.90`). |
| `area` | Onde aparece: `["f"]` feminino, `["m"]` masculino, `["f", "m"]` nas duas. |
| `img` | Caminho da foto. Se ficar vazio, aparece o quadro "EM BREVE". |

Para **adicionar um produto**, copie uma linha, mude o `id` (use o próximo número livre) e preencha os campos. Para **remover**, apague a linha.

### Fotos

- Coloque as fotos na pasta `img/`.
- Use nomes **sem acento, sem espaço e em minúsculas** (`calca-feminina.png`, e não `calça feminina.png`). O navegador diferencia `ç` de `c` e maiúsculas de minúsculas.
- O nome no código precisa ser idêntico ao do arquivo, **incluindo a extensão** (`.png`, `.jpg`...).
- Fotos com fundo claro e proporção próxima de 4:5 (vertical) ficam melhores nos cards.

### Textos

Os textos de cada seção estão no `index.html`. Procure pelo título da seção (por exemplo, `SOBRE A VITA`) e edite o parágrafo.

### Telefone e redes sociais

No `index.html`, dentro da seção `id="atendimento"`:

```html
<a href="tel:+5511900000000">(11) 90000-0000</a>

<a href="https://www.instagram.com/vita.oficial">Instagram</a>
<a href="https://www.tiktok.com/@vita.oficial">TikTok</a>
<a href="https://www.facebook.com/vita.oficial">Facebook</a>

<p class="handle">@vita.oficial nas três redes</p>
```

Troque o número (nos dois lugares: no `tel:` e no texto visível) e o `vita.oficial` pelo perfil verdadeiro.

---

## Identidade visual

A marca foi pensada para ser jovem e expressiva, com cores fortes e letras grandes.

| Cor | Código | Uso |
| --- | --- | --- |
| Preto | `#15131A` | Textos, bordas, sombras e seções escuras |
| Azul cobalto | `#2B2BFF` | Destaques, aviso do topo, seção de atendimento |
| Amarelo | `#FFD84D` | Selos, preços e detalhes |
| Lilás claro | `#E9E6FF` | Fundo da área masculina e da sacola |
| Branco | `#FFFFFF` | Fundo geral |

- **Fonte:** [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), do Google Fonts.
- **Símbolo:** um "V" com um traço curvo e uma estrela de quatro pontas, desenhado em SVG direto no HTML.
- **Estilo dos elementos:** bordas grossas, sombras sólidas (sem desfoque), cards levemente inclinados, botões arredondados.
- **Cores e medidas** ficam no começo do `style.css`, em `:root`. Mudar uma cor ali muda o site todo.

---

## Como funciona a sacola

- Clicar em **Adicionar à sacola** coloca o produto na sacola e abre o painel lateral.
- No painel, os botões **+** e **−** mudam a quantidade. Chegando a zero, o item sai da sacola.
- O **subtotal** e o contador do botão "Sacola" são atualizados na hora.
- A sacola fecha ao clicar no **×**, no fundo escurecido ou na tecla **Esc**.
- O botão **Continuar** só mostra um aviso de que o pagamento ainda não existe.

> A sacola fica guardada apenas na memória da página. Ao recarregar, ela esvazia.

---

## Publicar na internet

A forma mais simples e gratuita é o **GitHub Pages**:

1. No repositório, abra **Settings → Pages**.
2. Em **Branch**, escolha `main` e a pasta `/ (root)`, depois clique em **Save**.
3. Aguarde alguns minutos. O endereço aparece na mesma tela, no formato `https://liviavalentimS.github.io/Site-da-Empresa/`.

Para usar um domínio próprio (por exemplo, `vita.com.br`), é preciso comprar o domínio e configurá-lo nessa mesma tela.

---

## Pendências antes do lançamento

- [ ] Trocar as fotos de demonstração por **fotos próprias**, em boa resolução.
- [ ] Definir produtos, descrições e **preços reais**.
- [ ] Trocar o **telefone** e o **@ das redes sociais** de exemplo.
- [ ] Configurar **pagamento** (por exemplo, Pix, cartão ou um checkout pronto como Mercado Pago, Stripe ou Pagar.me).
- [ ] Definir **frete**, prazos e regras de **trocas e devoluções**, e escrever essas informações na seção de Atendimento.
- [ ] Preencher a seção **New In** com os lançamentos.
- [ ] Salvar a sacola entre visitas e criar a finalização do pedido (isso exige código de servidor ou uma plataforma de e-commerce).
- [ ] Remover o aviso "em construção" do topo e as frases "peça demonstrativa" dos produtos.
- [ ] Incluir política de privacidade e termos de uso.

### Sobre as imagens

As fotos de demonstração foram tiradas de lojas de outras marcas (o boné, por exemplo, tem o nome de outra marca bordado). **Fotos de produtos têm direitos de uso**, então elas servem apenas para testar o layout. Antes de publicar de verdade, use fotos próprias da VITA.

---

## Problemas comuns

**A página aparece sem estilo, com o logo gigante.**
O `style.css` não está sendo carregado. Confira se ele está na mesma pasta do `index.html` e se o nome está idêntico. No navegador, aperte `F12`, abra a aba *Network*, recarregue com `Ctrl + F5` e veja se o arquivo aparece em vermelho (erro 404).

**A foto do produto não aparece (só o texto alternativo).**
O nome ou o caminho da imagem não bate com o do `script.js`. Veja se a foto está dentro da pasta `img`, sem acento no nome e com a extensão correta. O Windows pode esconder a extensão; ative em *Exibir → Mostrar → Extensões de nomes de arquivos*.

**A lista de produtos não aparece.**
O `script.js` não carregou. Confira se ele está na mesma pasta do `index.html`.

**A fonte parece diferente.**
A Bricolage Grotesque vem da internet. Sem conexão, o navegador usa uma fonte padrão.

---

## Tecnologias

- HTML5
- CSS3 (variáveis, Grid, Flexbox, animações e media queries)
- JavaScript (sem bibliotecas)
- Google Fonts (Bricolage Grotesque)

---

## Autoria

Projeto da **VITA**, mantido por [@liviavalentimS](https://github.com/liviavalentimS).

© VITA · Todos os direitos reservados.
