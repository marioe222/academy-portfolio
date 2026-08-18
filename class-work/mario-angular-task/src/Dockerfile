# ---- Stage 1: Build the Angular app ----
FROM node:20-alpine AS build

WORKDIR /app

# Copy dependency files first (better layer caching)
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the source code
COPY . .

# Build the Angular app for production
RUN npm run build

# ---- Stage 2: Serve with Nginx 
FROM nginx:alpine

# Remove default nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy built Angular files from the build stage into nginx's serve folder
COPY --from=build /app/dist/mario-angular-task/browser /usr/share/nginx/html

# Copy custom nginx config (handles Angular routing)
COPY src/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]