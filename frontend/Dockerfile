# ใช้ Node เวอร์ชันล่าสุด (Current/Bleeding Edge)
FROM node:25-alpine

WORKDIR /app

# Copy dependencies
COPY package*.json ./

# Install dependencies (ข้าม Peer dependency warning เพราะเราใช้ของใหม่มาก)
RUN npm install --legacy-peer-deps

COPY . .

CMD ["npm", "run", "dev"]