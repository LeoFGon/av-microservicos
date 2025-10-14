FROM node:20-alpine
WORKDIR /app

COPY services/orders-service/package.json ./package.json
RUN npm install --only=production

COPY services/orders-service/src ./src
COPY common ./common

ENV PORT=4002
EXPOSE 4002
CMD ["npm","start"]
