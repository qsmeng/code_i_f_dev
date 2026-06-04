FROM mcr.microsoft.com/devcontainers/python:3.12

# Install Node.js and npm
RUN su vscode -c "mkdir -p /workspaces/code_i_f_dev" \
  && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
  && apt-get update && apt-get install -y nodejs \
  && npm install -g npm@latest
