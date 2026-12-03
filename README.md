# 🍲 Sopa do Engenhão - Aplicativo Web de Delivery

Aplicativo web responsivo (**Mobile-First**) desenvolvido especialmente para delivery de sopas, caldos e acompanhamentos artesanais, com identidade visual acolhedora, moderna e apetitosa.

---

## 🎨 Identidade Visual e Experiência do Usuário

- **Paleta de Cores Acolhedora:**
  - **Terracota Rico:** `#B8421D` / `#8F2E11`
  - **Laranja Apetitoso:** `#E8590C` / `#FF7A30`
  - **Amarelo Mostarda / Dourado:** `#D97706` / `#F59E0B`
  - **Fundo Creme / Aconchegante:** `#FAF6F0` / `#FFFDF9`
  - **Verde Oficial do WhatsApp:** `#25D366`
- **Tipografia:** Google Fonts *Plus Jakarta Sans* e detalhes elegantes em *Playfair Display*.
- **Micro-interações:** Sons suaves táteis (Web Audio API nativo sem arquivos externos), animações fluidas nos modais, toasts de notificação e indicador "Aberto Agora" pulsante.

---

## 🚀 Funcionalidades Implementadas

### 1. Cardápio e Vitrine de Produtos
- **Categorias Organizadas:**
  - 🍲 **Sopas Tradicionais** (Caldo de Abóbora, Feijão Mexicano, Vaca Atolada, Caldo de Aipim, Caldo Verde, Sopa de Ervilha, Angu à Baiana, Mocotó, Sopa de Legumes, Feijão Amigo - P 300ml: R$ 15 | M 500ml: R$ 20 | G 700ml: R$ 25).
  - 🥘 **Sopas Especiais** (Creme de Batata Baroa com Camarão, Bobó de Camarão, Caldo de Batata Baroa com Frango - P 300ml: R$ 20 | M 500ml: R$ 25 | G 700ml: R$ 30).
  - 🍱 **Quentinhas & Pratos** (Almoço Fixo: Bife de Alcatra, Frango à Milanesa, Frango Acebolado, Fígado Acebolado, Calabresa, Omelete + Cardápio do Dia de Segunda a Sábado: Panqueca, Picadinho, Parmegiana, Almôndegas, Feijoada e Estrogonofe - R$ 25).
  - 🥞 **Crepes do Engenhão** (Crepes Salgados Clássicos R$ 20, Especiais R$ 22, Doces com Nutella/Doce de Leite R$ 23 + Adicionais).
  - 🍞 **Acompanhamentos** (Porção de Mini Torradas da Casa - R$ 4,00).
  - 🥤 **Bebidas** (Heineken, Cerveja Latão, Chopp de Vinho, Red Bull, Refrigerantes Lata e 2L, Coca 600ml, Guaraná 1L, H2OH, Matte, Guaravita, Guaraviton, Gatorade, Del Valle e Águas).
- **Personalização de Tamanhos e Adicionais:**
  - Seleção de tamanhos: **P (300ml)**, **M (500ml)** ou **G (700ml)**.
  - Turbinar o caldo: **Porção de Mini Torradas**.
  - Ajuste de quantidade (+ / -).
- **Busca em Tempo Real e Filtro Horizontal:** Filtre por abas ou digite qualquer ingrediente na barra de busca.

### 2. Carrinho de Compras em Tempo Real
- **Barra Fixa Inferior:** Surge suavemente quando há itens na sacola, exibindo contagem e subtotal em tempo real.
- **Gaveta / Modal da Sacola:**
  - Detalhamento de cada item (tamanho, adicionais e preço unitário/subtotal).
  - Controle de quantidade (`+` e `-`) e exclusão direta.
  - Cálculo de Subtotal, Frete e Valor Total.
  - Persistência no `localStorage` (o cliente não perde o pedido ao recarregar a página).

### 3. Checkout, Dados do Cliente e Regras de Entrega
- Formulário validado com campos obrigatórios:
  - **Nome Completo**
  - **Telefone WhatsApp** com máscara dinâmica `(XX) XXXXX-XXXX`
  - **Forma de Entrega:**
    - 🛵 **Entrega (Delivery):**
      - **Raio Máximo de 5 km** a partir do endereço da loja (**R. José dos Reis, 183 - Engenho de Dentro, Rio de Janeiro - RJ, 20756-115**).
      - **Cálculo de Distância Automático:** Integração georreferenciada por CEP (AwesomeAPI/ViaCEP) e fallback inteligente para bairros do Rio de Janeiro via fórmula de Haversine.
      - **Tabela de Frete Oficial:**
        - **Até 1 km:** **R$ 6,00**
        - **Mais de 1 km até 5 km:** **R$ 10,00**
        - **Acima de 5 km:** Notificação de **"Não fazemos entrega nesse endereço"** com bloqueio do envio por delivery e recomendação para retirada no local.
    - 🏬 **Retirada no Local:** Mostra o endereço da loja (**R. José dos Reis, 183 - Engenho de Dentro**) e estimativa de tempo (20-30 min).
  - **Formas de Pagamento:**
    - 💠 **Pix**
    - 💳 **Cartão de Crédito**
    - 💳 **Cartão de Débito**
    - 💵 **Dinheiro:** Exibe automaticamente o campo opcional *"Precisa de troco para quanto?"*.
  - **Observações Gerais do Pedido:** Campo livre para instruções de entrega ou cozinha.

### 4. Integração Oficial com o WhatsApp
Ao clicar em **"Enviar Pedido pelo WhatsApp"**:
1. Valida se todos os campos obrigatórios estão preenchidos.
2. Monta uma mensagem estruturada, legível e profissional com emojis e negrito (`*texto*`).
3. Redireciona via API oficial:
   `https://wa.me/5521982708202?text=...`
   enviando diretamente para o número **+55 21 98270-8202**.

---

## 📁 Estrutura de Arquivos

```text
App de sopa/
├── index.html         # Estrutura HTML5 semântica e acessível
├── css/
│   └── style.css      # Design System, variáveis de cores quentes e responsividade
├── js/
│   ├── products.js    # Catálogo de produtos, tamanhos, adicionais e configurações da loja
│   └── app.js         # Lógica do carrinho, cálculo, checkout, máscara e integração WhatsApp
└── README.md          # Documentação do projeto
```

---

## 📱 Como Transformar em Aplicativo de Telefone (APK / PWA)

O aplicativo já está configurado como um **PWA (Progressive Web App)** completo com `manifest.json`, ícones de alta resolução e `sw.js` (Service Worker).

### Opção 1: Instalação Direta no Celular (Sem precisar de APK nem Play Store)
1. Hospede os arquivos em qualquer link web gratuito (Vercel, Netlify, GitHub Pages ou seu próprio domínio).
2. Abra o link no navegador do celular (Chrome no Android ou Safari no iPhone).
3. No Chrome: toque nos três pontinhos e selecione **"Adicionar à tela inicial"** ou **"Instalar Aplicativo"**.
4. O ícone oficial da **Sopa do Engenhão** aparecerá na tela do celular e abrirá em tela cheia como um aplicativo nativo.

### Opção 2: Gerar arquivo `.apk` para Android em 2 minutos (Grátis)
1. **Pelo WebIntoApp (Super simples):**
   - Acesse [webintoapp.com](https://www.webintoapp.com/).
   - Se seu app já estiver online, insira a URL. Se estiver em arquivo local, suba o arquivo `.zip` da pasta do projeto.
   - Nomeie como **Sopa do Engenhão**, selecione o ícone `icons/icon-512.png`.
   - Clique em **"Make App"** e faça o download do arquivo `.apk` pronto para instalar em qualquer celular Android.
2. **Pelo PWABuilder (Oficial Microsoft):**
   - Acesse [pwabuilder.com](https://www.pwabuilder.com/).
   - Cole a URL do seu site publicado.
   - Clique em **"Package for Android"** para gerar o APK assinado para download ou publicação na Google Play.

---

## 🛠️ Como Abrir e Executar

1. **Diretamente no Navegador:**
   - Dê um duplo-clique no arquivo `index.html` ou clique com o botão direito e selecione seu navegador preferido (Google Chrome, Microsoft Edge, Firefox, Safari).
   - O projeto é 100% autônomo, não necessita de instalação de pacotes externos nem configuração de servidor.

2. **Como Hospedar:**
   - Pode ser hospedado gratuitamente em plataformas como **Vercel**, **Netlify**, **GitHub Pages** ou qualquer servidor web tradicional simplesmente enviando esta pasta.
