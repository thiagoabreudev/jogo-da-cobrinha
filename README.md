# 🐍 Jogo da Cobrinha

Jogo da cobrinha clássico desenvolvido com design moderno e minimalista.

## 🎮 Como Jogar

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Acesse no navegador:**
   ```
   http://localhost:5173/
   ```

## ✨ Recursos

### Gameplay
- 🎯 Controles responsivos com setas (↑ ↓ ← →) ou WASD
- ⏸️ Sistema de pausa com ESC ou ESPAÇO
- 🍎 Comida aleatória com efeito visual pulsante
- 💚 Cobrinha com olhos direcionais animados
- 💥 Detecção de colisões (paredes, corpo próprio e obstáculos)

### Níveis de Dificuldade
- **5 níveis selecionáveis** no menu inicial
- Velocidade aumenta progressivamente
- Obstáculos aparecem em níveis mais altos:
  - Nível 1: Sem obstáculos
  - Nível 2-3: Poucos obstáculos
  - Nível 4-5: Muitos obstáculos
- Progressão automática a cada 50 pontos

### Sistema de Pontuação
- 📊 Score em tempo real
- 🏆 High score salvo no localStorage
- 🎉 Indicação visual de novo recorde
- +10 pontos por comida coletada

### Design
- 🎨 Interface moderna e minimalista
- 🌈 Gradientes suaves e cores harmoniosas
- ✨ Animações fluidas
- 📱 Responsivo (funciona em desktop, tablet e mobile)

## 🛠️ Stack Tecnológica

- **Vue 3** - Framework JavaScript reativo
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **Vite** - Build tool e dev server

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 📁 Estrutura do Projeto

```
src/
├── components/      # Componentes Vue
│   ├── GameBoard.vue
│   ├── GameMenu.vue
│   ├── GameOver.vue
│   └── ScorePanel.vue
├── composables/     # Lógica reutilizável
│   ├── useGame.ts
│   ├── useScore.ts
│   └── useSnake.ts
├── types/           # TypeScript types
│   └── game.ts
├── utils/           # Funções utilitárias
│   └── localStorage.ts
└── App.vue          # Componente raiz
```

## 📝 Documentação

Para detalhes completos sobre o desenvolvimento, consulte o arquivo [etapas.md](etapas.md).

## 🎯 Objetivo

Jogo da cobrinha online com design bonito, múltiplos níveis de dificuldade e sistema de pontuação persistente. 
