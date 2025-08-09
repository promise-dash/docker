#stage 1
FROM node:18-alpine AS builder

WORKDIR /app

COPY public ./public

RUN echo "Build complete!" > /app/public/build.txt


#stage 2
FROM node:18-alpine

WORKDIR /app

COPY package*.json .

RUN npm install

COPY server.js .

COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["node", "server.js"]
