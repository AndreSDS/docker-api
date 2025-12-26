
# Imagem base Node.js
FROM node:20-alpine

# Diretório de trabalho
WORKDIR /app

# Copia os arquivos de configuração e dependências
COPY package.json pnpm-lock.yaml ./

# Instala pnpm globalmente e dependências do projeto
RUN npm install -g pnpm && pnpm install

# Copia o restante do código
COPY . .

# Expõe a porta padrão (ajuste se necessário)
EXPOSE 3000

# Comando para rodar em modo desenvolvimento com hot reload
CMD ["pnpm", "start"]
