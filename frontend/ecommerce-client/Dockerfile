# BUILD STAGE

FROM node:20 AS build

WORKDIR /app

COPY frontend/ecommerce-client/package*.json ./

RUN npm install

COPY frontend/ecommerce-client .

RUN npm run build

# PRODUCTION STAGE

FROM nginx:alpine

COPY frontend/ecommerce-client/nginx/default.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]