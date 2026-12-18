FROM mcr.microsoft.com/playwright:v1.63.0-noble@sha256:bc6ab0d6d44ff4826e4cb8c1e6d801e185bfc42bb0753f8e2a30efc70db054c7
WORKDIR /workspace
RUN npm install --global pnpm@10.26.2
COPY . .
RUN pnpm install --frozen-lockfile && pnpm build:emails
ENV CI=true
CMD ["pnpm", "test:visual"]
