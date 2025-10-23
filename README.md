# 💱 App Currency Converter

Um aplicativo simples e elegante desenvolvido em **React Native (Expo)** para converter valores entre diferentes moedas em tempo real.

---

## 🚀 Visão Geral

O **Currency Converter** permite que o usuário:
- Escolha moedas de origem e destino.
- Informe um valor para conversão.
- Obtenha instantaneamente o resultado com base na taxa de câmbio atual.
- Inverta as moedas com um toque no botão **swap**.
- Veja a taxa de câmbio utilizada no cálculo.

Tudo isso com uma interface intuitiva e responsiva, totalmente adaptada para Android e iOS.

---

## 🧩 Tecnologias Utilizadas

| Tecnologia | Descrição |
|-------------|------------|
| Expo | Framework para desenvolvimento mobile com React Native |
| React Native | Base do app mobile |
| React Native SVG | Ícones vetoriais em formato SVG |
| React Native Safe Area Context | Controle automático de margens seguras (notch, status bar etc.) |
| Expo StatusBar | Controle visual da barra de status |
| ExchangeRate API (ou similar) | Fonte de dados de câmbio em tempo real |

---

## 📱 Funcionalidades

✅ Conversão entre diferentes moedas  
✅ Atualização em tempo real via API  
✅ Botão de inversão (swap) entre moedas  
✅ Layout responsivo com SafeAreaView  
✅ Tratamento de abertura/fechamento de teclado  
✅ Interface moderna e leve  

---

## 🧠 Estrutura de Código

```
app-currency-converter/
│
├── App.js                # Componente principal do app
├── App.styles.js         # Estilos globais
│
└── src/
    ├── components/       # Componentes reutilizáveis (Button, Input, ResultCard)
    ├── constants/        # Constantes de moedas disponíveis
    ├── services/         # Comunicação com a API de câmbio
    └── utils/            # Funções auxiliares (ex: convertCurrency)
```

---

## ⚙️ Instalação e Execução

> ⚠️ Pré-requisitos:  
> - Node.js  
> - Expo CLI

1️⃣ **Clonar o repositório**
```bash
git clone https://github.com/devhonorato/app-currency-converter.git
cd app-currency-converter
```

2️⃣ **Instalar dependências**
```bash
npm install
# ou
yarn
```

3️⃣ **Executar o app**
```bash
npm start
```

4️⃣ **Abrir no dispositivo**
- Escaneie o QR Code no terminal com o aplicativo **Expo Go** (Play Store / App Store)

---

## 🧾 Scripts Disponíveis

| Comando | Descrição |
|----------|------------|
| `npm start` | Inicia o servidor de desenvolvimento Expo |
| `npm run android` | Executa o app em um emulador Android |
| `npm run ios` | Executa o app em um simulador iOS |
| `npm run web` | Abre o app no navegador |

---

## 🎨 Interface

O aplicativo segue uma estética minimalista, com foco em legibilidade e contraste.  
A cor primária é usada para destacar ações importantes, como conversão e troca de moedas.

Exemplo do botão **swap**:
```jsx
<TouchableOpacity style={styles.swapButtom}>
  <Svg viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={24} height={24}>
    <Path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
  </Svg>
</TouchableOpacity>
```

---

## 🧠 Conceitos Envolvidos

- **Hooks** (`useState`, `useEffect`)  
- **Componentização** e **reutilização** de elementos  
- **SafeAreaView** para evitar sobreposição com o sistema  
- **KeyboardAvoidingView** para lidar com o teclado no mobile  
- **Integração com API externa**

---

## 🧰 Dependências principais

```json
{
  "expo": "~54.0.18",
  "expo-status-bar": "~3.0.8",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "react-native-safe-area-context": "~5.6.0",
  "react-native-svg": "^15.14.0"
}
```

---

## 🧑‍💻 Autor

Desenvolvido por **Felipe Honorato**  
💼 GitHub: https://github.com/devhonorato  

☕ Apoie este projeto: *cada café ajuda a continuar criando soluções open-source!*
[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/devhonorato)
---

## 📄 Licença

Este projeto está sob a licença **MIT** — sinta-se livre para usar e modificar.

## ❤️ Thanks 
