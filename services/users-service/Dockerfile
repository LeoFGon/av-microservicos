FROM node:20-alpine
WORKDIR /app

COPY services/users-service/package.json ./package.json
RUN npm install --only=production

COPY services/users-service/src ./src

COPY common ./common

ENV PORT=4001
EXPOSE 4001
CMD ["npm","start"]
