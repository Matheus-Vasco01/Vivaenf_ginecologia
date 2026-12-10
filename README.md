# Vivaenf Ginecologia — Website Institucional e Educativo

> 🔗 **Acesse online:** [vivaenfginecologia.vercel.app](https://vivaenfginecologia.vercel.app/)

Site institucional completo, responsivo, acolhedor e fundamentado em evidências científicas desenvolvido para o projeto acadêmico de Enfermagem **Vivaenf Ginecologia**, com foco na saúde da mulher, prevenção e cuidado humanizado.

> **Slogan:** *Seu corpo. Sua escolha. Seu cuidado.*

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** semântico, acessível e otimizado para SEO (Open Graph)
- **CSS3** (Vanilla CSS com Design System próprio e responsividade mobile-first)
- **JavaScript (ES6+)** puro para busca, filtros por categoria, modais interativos de artigos e envio assíncrono
- **Formspree** para encaminhamento do formulário de contato
- **Vercel** para hospedagem e deploy contínuo

---

## 🎨 Identidade Visual e Paleta de Cores

O projeto segue rigorosamente a identidade visual e o logotipo oficial da Vivaenf:

| Cor | Hex | Aplicação no Projeto |
| :--- | :--- | :--- |
| **Verde-escuro** | `#174C3C` | Títulos, textos de destaque, botões primários e rodapé |
| **Rosa queimado** | `#C8797D` | Botões secundários, ícones, links, badges e detalhes de destaque |
| **Rosa-claro** | `#F0C2C0` | Fundos suaves, formas decorativas e realces |
| **Creme** | `#FAF6F0` | Fundo predominante e acolhedor das páginas |
| **Branco** | `#FFFFFF` | Superfície dos cards, formulário e áreas de leitura |
| **Cinza-esverdeado** | `#64756D` | Textos complementares e de apoio |

---

## 👩‍⚕️ Equipe Acadêmica de Enfermagem

Integrantes do projeto apresentadas com fotografia e nomes reais:
- **Enfermeira Jamily**
- **Enfermeira Júlia**
- **Enfermeira Letícia**
- **Enfermeira Gabriely**

---

## 📁 Estrutura de Arquivos

```
Vivaenf_ginecologia/
├── index.html                           # Estrutura semântica principal e SEO
├── README.md                            # Documentação do projeto
├── LICENSE                              # Licença do código-fonte (MIT)
├── .gitignore                           # Arquivos ignorados pelo Git (.vercel)
└── assets/
    ├── css/
    │   └── styles.css                   # Design System completo e responsivo (Vanilla CSS)
    ├── js/
    │   └── main.js                      # Lógica de navegação, busca, filtros, modais e formulário
    └── images/
        ├── logo-icon.png                # Símbolo botânico e feminino com fundo transparente
        ├── logo-full.jpg                # Logotipo completo com slogan oficial
        ├── logo-full.png                # Logotipo completo em PNG
        ├── logo-full-transparent.png    # Logotipo completo com fundo transparente
        ├── clinic-facade.jpg            # Fachada e estrutura física da Vivaenf Ginecologia
        ├── team-vivaenf.jpg             # Fotografia da equipe reunida de jaleco
        ├── hero-photo.jpg               # Fotografia de destaque do banner
        ├── consultation-photo.jpg       # Imagem representativa de acolhimento clínico
        ├── wellness-photo.jpg           # Imagem de bem-estar e autocuidado
        ├── article-ciclo.jpg            # Ilustração/capa de artigo sobre ciclo menstrual
        ├── article-dialogo.jpg          # Ilustração/capa de artigo sobre diálogo e acolhimento
        ├── article-enfermagem.jpg       # Ilustração/capa de artigo sobre enfermagem ginecológica
        └── article-intima.jpg           # Ilustração/capa de artigo sobre saúde íntima
```

---

## 🚀 Como Executar Localmente

### Opção 1: Abrir diretamente no navegador
Basta dar um duplo clique no arquivo [`index.html`](./index.html).

### Opção 2: Servidor Local (Python)
No terminal PowerShell ou Prompt de Comando dentro da pasta do projeto:
```bash
python -m http.server 8080
```
Em seguida, acesse no navegador: `http://localhost:8080`

### Opção 3: Extensão Live Server (VS Code / IDE)
Clique com o botão direito em `index.html` e selecione **Open with Live Server**.

---

## ✏️ Como Personalizar Textos, Artigos e Informações

### 1. Adicionar ou Editar Artigos do Blog
Abra o arquivo [`assets/js/main.js`](./assets/js/main.js) e localize o array `ARTICLES_DATA`. Cada artigo contém:
- `id`: identificador único para URL amigável (`#artigo-seu-tema`);
- `title`: título do artigo;
- `category`: nome da categoria exibido no badge;
- `categorySlug`: slug para filtro (`ginecologia`, `prevencao`, `ciclo`, `saude-intima`, `enfermagem`, `autocuidado`);
- `readTime`: estimativa de leitura (ex: `5 min de leitura`);
- `summary`: resumo curto exibido no card;
- `content`: conteúdo formatado em HTML com títulos (`<h3>`), listas (`<ul>`) e parágrafos (`<p>`);
- `references`: lista de fontes oficiais (ex: Ministério da Saúde, INCA, FEBRASGO, COFEN).

### 2. Formulário de Contato Integrado
O formulário de contato está integrado e ativo via **Formspree** (`https://formspree.io/f/mnpjlpyo`), encaminhando mensagens diretamente para a caixa de entrada oficial: **vivaenfginecologia@gmail.com**.

O envio ocorre de forma assíncrona (AJAX / Fetch API) sem recarregar a página, com validação de campos e notificações em tempo real.

---

## 🌐 Informações e Redes Oficiais

- **Local de Referência / Endereço:** Laboratório Especiazi — Av. Tupãssi, 5571 - Centro, Assis Chateaubriand - PR, 85935-000
- **E-mail Oficial:** [vivaenfginecologia@gmail.com](mailto:vivaenfginecologia@gmail.com)
- **Instagram Oficial:** [@vivaenf_ginecologia](https://www.instagram.com/vivaenf_ginecologia/)
- **Natureza do Projeto:** Iniciativa acadêmica de extensão e educação em saúde da mulher.
- **Site Oficial:** [vivaenfginecologia.vercel.app](https://vivaenfginecologia.vercel.app/)

---

## 📄 Licença

O código-fonte deste projeto está licenciado sob a [Licença MIT](./LICENSE). As fotografias da equipe, logotipo e identidade visual pertencem ao projeto acadêmico **Vivaenf Ginecologia**.
