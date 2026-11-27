# Viva Local: template de site para pequenos negócios

Site de uma página (HTML, CSS e JavaScript puros), responsivo, sem bibliotecas e sem servidor.
Pode ser publicado de graça em qualquer hospedagem de arquivos estáticos.

> **Todo o conteúdo é fictício.** Nome, textos, telefone, e-mail, endereço e a data de fundação são exemplos.
> Troque tudo antes de publicar para um cliente.

## Estrutura

```
Site/
├── index.html            Conteúdo e estrutura da página
├── README.md             Este guia
└── assets/
    ├── css/style.css     Visual (cores e fontes no topo do arquivo)
    ├── js/script.js      Comportamento (dados de contato no topo do arquivo)
    └── images/           Logo, favicon e imagens
```

## Como personalizar

### 1. Nome, WhatsApp, telefone e e-mail
Abra `assets/js/script.js` e edite o bloco `CONFIG` no início do arquivo:

```js
const CONFIG = {
  brandName: "Viva Local",
  whatsappNumber: "",               // país + DDD + número, só dígitos
  whatsappMessage: "Olá! Vim pelo site...",
  phoneDisplay: "",
  phoneLink: "",
  email: "",
  address: "",
  hours: "",
};
```

Esses valores são aplicados em todos os botões e textos de contato, inclusive no formulário.
Exemplo de número do Brasil: `5511999999999` (55 = Brasil, 11 = DDD).

### 2. Cores
No topo de `assets/css/style.css`, altere as variáveis em `:root`:

| Variável | Uso |
|---|---|
| `--color-bg` | Fundo da página |
| `--color-primary` | Verde floresta: botões, títulos de destaque, seção de contato |
| `--color-secondary` | Verde sage: detalhes e linhas |
| `--color-secondary-soft` | Fundo da seção de serviços |
| `--color-text` | Texto principal |

Atenção: confira se o texto continua legível sobre o novo fundo (use um verificador de contraste, como o do WebAIM).

### 3. Fontes
As fontes Manrope e DM Sans são carregadas do Google Fonts (link no `<head>` do `index.html`).
Para trocar, mude o link e as variáveis `--font-heading` e `--font-body` no CSS.
Sem internet, o navegador usa as fontes do sistema e o site continua funcionando.

### 4. Logotipo e ícone
Substitua `assets/images/logo.svg` e `assets/images/favicon.svg` pelos arquivos do cliente (pode ser PNG, mas ajuste o nome nas tags `<img>` e no `<link rel="icon">`).
O nome ao lado do logo vem do `brandName` no `script.js`.

### 5. Imagens
O modelo traz ilustrações em SVG (`hero.svg` e `about.svg`), criadas para este template e livres para uso.
Para usar fotos reais do cliente:

1. Salve a foto em `assets/images/` (por exemplo, `hero.jpg`). Prefira JPG ou WebP com até 300 KB.
2. No `index.html`, troque `src="assets/images/hero.svg"` por `src="assets/images/hero.jpg"`.
3. Atualize o texto do atributo `alt` para descrever a nova foto.

Bancos de imagens: Unsplash, Pexels e Pixabay. Confira a licença e os termos de cada imagem. As fotos remotas usadas nesta demonstração precisam de internet; para o site final, prefira baixar imagens licenciadas/autorizadas e armazená-las em `assets/images/`.

### 6. Textos e seções
Todo o texto está no `index.html`, dentro das seções `#sobre`, `#servicos`, `#diferenciais` e `#contato`.
Para adicionar um serviço, copie um bloco `<li class="card">...</li>`. Para remover uma seção, apague o bloco `<section>` e o link correspondente no menu e no rodapé.

## Como publicar (gratuito)

Escolha uma das opções. Em todas, o site é publicado a partir da pasta `Site/`.

- **Netlify Drop:** acesse app.netlify.com/drop e arraste a pasta `Site` para a página.
- **Cloudflare Pages:** crie um projeto, escolha "Upload direto" e envie a pasta.
- **GitHub Pages:** envie os arquivos para um repositório, vá em *Settings > Pages* e escolha a branch principal.

Depois de publicar, você pode ligar um domínio próprio (por exemplo, `www.nomedaempresa.com.br`) nas configurações da hospedagem.

## Checklist antes de entregar ao cliente

- [ ] Trocar `brandName`, WhatsApp, telefone e e-mail no `script.js`
- [ ] Testar o botão de WhatsApp e o formulário no celular
- [ ] Trocar logo, favicon e imagens
- [ ] Reescrever os textos e remover o aviso de "site modelo" do rodapé
- [ ] Atualizar o `<title>` e a `description` no `<head>`
- [ ] Conferir cores, contraste e leitura no celular
- [ ] Informar endereço e horário reais (ou apagar as linhas)

## Atualizações desta versão

- Hero e seção Sobre com fotografias externas do Unsplash (necessitam de internet).
- Nova seção de portfólio com três imagens ilustrativas e aviso para substituí-las por fotos autorizadas dos projetos reais.
- Atalho flutuante de WhatsApp, exibido somente quando um número válido é configurado.
- Campos de telefone, e-mail, endereço e horário ficam ocultos quando não configurados, evitando publicar dados fictícios.
- Formulário fica desativado até que um WhatsApp válido seja informado.
- Ajustes de tipografia, contraste, espaçamento, cartões e comportamento em telas pequenas.

## Recursos incluídos

- Menu responsivo com abertura e fechamento acessíveis (teclado e leitor de tela)
- Rolagem suave entre seções e destaque do item ativo no menu
- Botões de WhatsApp, telefone e e-mail configurados em um só lugar
- Formulário que monta a mensagem e abre o WhatsApp (não precisa de servidor)
- Ano do rodapé atualizado automaticamente
- Respeita a preferência de "movimento reduzido" do sistema
- Link "Pular para o conteúdo" e foco visível para navegação por teclado
