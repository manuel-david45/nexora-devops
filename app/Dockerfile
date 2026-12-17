FROM node:22-alpine
WORKDIR /app 
COPY certs/ /tmp/certs/
COPY package.json ./



RUN if [ -f /tmp/certs/kaspersky-ca.crt ]; then \
      NODE_EXTRA_CA_CERTS=/tmp/certs/kaspersky-ca.crt npm install --omit=dev; \
    else \
      npm install --omit=dev; \
    fi
COPY server.js ./

ARG VERSION=dev
ENV APP_VERSION=$VERSION
EXPOSE 3000

USER node

CMD ["node", "server.js"]
