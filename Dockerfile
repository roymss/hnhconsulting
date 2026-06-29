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

# Install dependencies Laravel & React
RUN composer install --no-dev --optimize-autoloader
RUN npm install --legacy-peer-deps
RUN npm run build

# Atur permission folder storage & bootstrap
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

# Expose port yang digunakan Hugging Face (default: 7860)
EXPOSE 7860

# Jalankan server lewat script pembantu atau langsung via command
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=7860"]