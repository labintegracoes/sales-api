# Imagem oficial do Node.js
FROM node

# Diretório de trabalho no container
WORKDIR /src/app

# Copia os arquivos de dependência
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante dos arquivos da aplicação
COPY . .

# Expõe a porta que o app vai rodar
EXPOSE 5001

# Comando para rodar a aplicação
CMD [ "node", "server.js" ]