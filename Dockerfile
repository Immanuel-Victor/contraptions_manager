FROM node:24.16.0-alpine
WORKDIR /app
COPY . /app/
RUN npm i
EXPOSE 3000
RUN npm run build
CMD [ "npm", "start" ]
HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 CMD [ "curl -f http://localhost:3000" ]
