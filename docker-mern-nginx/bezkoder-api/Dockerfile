#stage 1
FROM node:16-alpine AS builder

WORKDIR /app

COPY package*.json .
RUN npm install

COPY . .
#RUN npm run build

#stage 2
FROM node:16-slim

WORKDIR /app

COPY --from=builder /app .

EXPOSE 5000

CMD ["npm", "start"]
