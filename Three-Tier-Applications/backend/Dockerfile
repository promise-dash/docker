#stage 1
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json .

RUN npm install

COPY . .

#stage 2
FROM node:18-slim

WORKDIR /app

COPY --from=builder /app .

EXPOSE 5000

CMD ["npm", "start"]
