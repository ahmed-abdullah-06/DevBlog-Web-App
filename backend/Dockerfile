# Base image — Node.js version 20, lightweight alpine variant
FROM node:20-alpine

WORKDIR /app

# Copy the root package manifest and install backend dependencies
COPY package*.json ./
RUN npm install

# Copy only the files needed to run the Express backend
COPY server.js ./
COPY backend ./backend

EXPOSE 5000
CMD ["node", "server.js"]