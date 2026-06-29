# Menggunakan image PHP resmi dengan ekstensi yang dibutuhkan Laravel
FROM php:8.4-fpm-alpine

# Install system dependencies & Node.js (untuk React/Vite)
RUN apk add --no-cache \
    nginx \
    supervisor \
    nodejs \
    npm \
    libpng-dev \
    libjpeg-turbo-dev \
    freetype-dev \
    zip \
    libzip-dev \
    unzip \
    git \
    bash

# Install PHP extensions
RUN docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo_mysql gd zip

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Set working directory
WORKDIR /var/www/html

# Copy semua file proyek ke dalam container
COPY . .

# 🏛️ SOLUSI 1: Buat file .env tiruan agar Laravel tidak crash saat build
RUN cp .env.example .env

# Install dependencies Laravel & React
RUN composer install --no-dev --optimize-autoloader
RUN npm install --legacy-peer-deps
RUN npm run build

# Atur permission folder storage, bootstrap, dan public (untuk aset Vite)
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache /var/www/html/public

# 🛠️ SOLUSI 2: Paksa konfigurasi environment langsung ke sistem Docker
ENV APP_ENV=production
ENV APP_DEBUG=false
ENV APP_URL=https://roymss-lexos-app.hf.space
ENV ASSET_URL=https://roymss-lexos-app.hf.space
# Mengaktifkan debug sementara (true) agar jika masih error 500, 
# detail error-nya akan tertulis jelas di layar browser Anda, bukan angka 500 polos lagi.

# Expose port yang digunakan Hugging Face (default: 7860)
EXPOSE 7860

# 🚀 SOLUSI 3: Pastikan APP_KEY di-generate setiap kali kontainer dinyalakan
CMD touch database/database.sqlite && \
    php artisan key:generate --force && \
    php artisan migrate --seed --force && \
    sed -i 's/\$proxies/\$proxies = "*"/g' app/Http/Middleware/TrustProxies.php || true && \
    php artisan config:cache && \
    php artisan route:cache && \
    php artisan view:cache && \
    php artisan serve --host=0.0.0.0 --port=7860