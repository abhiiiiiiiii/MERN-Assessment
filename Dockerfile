# Use a multi-stage build for the Next.js frontend
FROM node:18-alpine AS client-builder
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Final Stage
FROM node:18-alpine
WORKDIR /app

# Copy server files
COPY server/package*.json ./server/
RUN cd server && npm install
COPY server/ ./server/

# Copy built frontend
COPY --from=client-builder /app/client/.next ./client/.next
COPY --from=client-builder /app/client/node_modules ./client/node_modules
COPY --from=client-builder /app/client/package.json ./client/package.json

EXPOSE 5001 9002

# Simplified start script (in a real world we'd use PM2)
CMD ["sh", "-c", "cd /app/server && npm start & cd /app/client && npm start -- -p 9002"]
