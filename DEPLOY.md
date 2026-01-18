# 🚀 Guia de Deploy - Jogo da Cobrinha

## Status Atual
✅ Repositório Git inicializado localmente
✅ Commit inicial criado com todos os arquivos
⏳ Aguardando criação do repositório no GitHub
⏳ Aguardando deploy na Vercel

---

## Passo 1: Criar Repositório no GitHub

### Opção A: Via Interface Web (Recomendado)

1. Acesse [github.com/new](https://github.com/new)

2. Preencha os dados:
   - **Repository name**: `jogo-da-cobrinha` (ou outro nome de sua preferência)
   - **Description**: "Jogo da cobrinha com Vue 3, TypeScript e Tailwind CSS"
   - **Public** ou **Private**: escolha conforme preferir
   - **NÃO marque** "Initialize this repository with a README"
   - **NÃO adicione** .gitignore nem license (já temos localmente)

3. Clique em **"Create repository"**

4. Na próxima tela, você verá instruções. **Copie a URL do repositório** que aparece no topo
   - Formato: `https://github.com/seu-usuario/jogo-da-cobrinha.git`

### Opção B: Via GitHub CLI (se tiver instalado)

```bash
gh repo create jogo-da-cobrinha --public --source=. --remote=origin --push
```

---

## Passo 2: Conectar e Fazer Push

Depois de criar o repositório no GitHub, execute estes comandos no terminal:

```bash
# Adicione o repositório remoto (substitua SEU-USUARIO pelo seu usuário do GitHub)
git remote add origin https://github.com/SEU-USUARIO/jogo-da-cobrinha.git

# Faça o push do código
git push -u origin main
```

### Se você já tem um repositório remoto configurado:
```bash
# Verificar remoto atual
git remote -v

# Remover remoto antigo se necessário
git remote remove origin

# Adicionar novo remoto
git remote add origin https://github.com/SEU-USUARIO/jogo-da-cobrinha.git

# Push
git push -u origin main
```

---

## Passo 3: Deploy na Vercel

### Opção A: Deploy via Interface Web (Mais Fácil)

1. Acesse [vercel.com](https://vercel.com) e faça login (pode usar sua conta GitHub)

2. Clique em **"Add New..."** → **"Project"**

3. **Import Git Repository**:
   - Clique em **"Import"** ao lado do repositório `jogo-da-cobrinha`
   - Se não aparecer, clique em **"Adjust GitHub App Permissions"** para dar acesso

4. **Configure Project**:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (padrão)
   - **Build Command**: `npm run build` (já detectado automaticamente)
   - **Output Directory**: `dist` (já detectado automaticamente)
   - **Install Command**: `npm install` (já detectado automaticamente)

5. Clique em **"Deploy"**

6. Aguarde alguns minutos. A Vercel vai:
   - ✅ Instalar dependências
   - ✅ Executar build
   - ✅ Fazer deploy
   - ✅ Gerar uma URL pública

7. Quando finalizar, você terá:
   - **Production URL**: `https://jogo-da-cobrinha-xxx.vercel.app`
   - Deploy automático a cada push na branch main

### Opção B: Deploy via CLI (Avançado)

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login na Vercel
vercel login

# Deploy (primeira vez)
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (sua conta)
# - Link to existing project? No
# - Project name? jogo-da-cobrinha
# - In which directory is your code located? ./
# - Want to override settings? No

# Deploy para produção
vercel --prod
```

---

## Passo 4: Configurar Domínio Personalizado (Opcional)

1. Na dashboard da Vercel, clique no seu projeto
2. Vá em **"Settings"** → **"Domains"**
3. Adicione seu domínio personalizado
4. Configure os registros DNS conforme instruído

---

## 🎯 URLs Finais

Após completar o deploy, você terá:

- **Repositório GitHub**: `https://github.com/SEU-USUARIO/jogo-da-cobrinha`
- **Deploy Vercel**: `https://jogo-da-cobrinha-xxx.vercel.app`
- **Preview**: Cada pull request gera uma URL de preview automática

---

## 📝 Próximos Commits

Para futuras mudanças no código:

```bash
# Fazer alterações nos arquivos...

# Adicionar arquivos modificados
git add .

# Criar commit
git commit -m "Descrição das mudanças"

# Enviar para GitHub
git push

# A Vercel vai fazer deploy automático! 🚀
```

---

## 🔧 Troubleshooting

### Build falhou na Vercel?

Verifique:
- ✅ Build roda localmente: `npm run build`
- ✅ Sem erros de TypeScript: `npx tsc --noEmit`
- ✅ Todas as dependências no package.json

### Push para GitHub falhou?

Verifique:
- ✅ Autenticação configurada (GitHub CLI ou SSH)
- ✅ URL remota correta: `git remote -v`
- ✅ Permissões de acesso ao repositório

### Página em branco na Vercel?

Verifique:
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `dist`
- ✅ Console do navegador para erros JavaScript

---

## 📊 Estatísticas

- **Build time na Vercel**: ~1-2 minutos
- **Deploy automático**: A cada push na branch main
- **Bandwidth**: Ilimitado no plano gratuito
- **Builds por mês**: 100 no plano gratuito (mais que suficiente)

---

## ✅ Checklist

- [ ] Repositório criado no GitHub
- [ ] Push inicial realizado
- [ ] Deploy configurado na Vercel
- [ ] Build passou com sucesso
- [ ] Aplicação acessível via URL pública
- [ ] Jogo funciona corretamente online
- [ ] URL compartilhada com outras pessoas

---

## 🎮 Pronto!

Seu jogo da cobrinha agora está online e pode ser jogado por qualquer pessoa com a URL!

Compartilhe o link e divirta-se! 🐍✨
