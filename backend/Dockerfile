FROM node:20-alpine

WORKDIR /app

# Install dependencies first (layer caching)
COPY package.json .
RUN npm install --omit=dev

# Copy source
COPY src ./src

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s \
  CMD wget -qO- http://localhost:5000/health || exit 1

CMD ["node", "src/index.js"]
