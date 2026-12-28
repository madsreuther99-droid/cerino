FROM node:22-bookworm-slim
WORKDIR /app
RUN echo '{"type":"module"}' > package.json && npm i playwright && npx playwright install --with-deps chromium
COPY src/agent.js src/agent.js
COPY helper/helper.mjs helper/helper.mjs
CMD ["node", "helper/helper.mjs"]
