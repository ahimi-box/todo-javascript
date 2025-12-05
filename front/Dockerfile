FROM node:22

WORKDIR /var/www/html

# 依存だけインストール（キャッシュ利用）
COPY package*.json ./
RUN npm install || true

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]