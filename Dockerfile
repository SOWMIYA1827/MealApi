# Base Image
FROM node:20

# Working Directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy remaining files
COPY . .

# Expose React Port
EXPOSE 3000

# Start React App
CMD ["npm","start"]
