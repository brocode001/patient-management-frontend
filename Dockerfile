# Use Node image
FROM node:20-alpine

WORKDIR /app

# Copy package files and install
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Expose dev server port
EXPOSE 4200

# Start Angular dev server
CMD ["npm", "start"]