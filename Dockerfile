FROM node:18-alpine

# Set working directory to /mnt as required by the review rules
WORKDIR /mnt

# Copy package files and install deps (including dev deps so we can build)
COPY package.json package-lock.json ./
RUN npm ci

# Copy the project into the image at /mnt
COPY . /mnt

# Build the TypeScript project
RUN npm run build

# Remove devDependencies to keep image smaller
RUN npm prune --production || true

# Expose the required port
EXPOSE 9090

# Make scripts executable and set entrypoint
RUN chmod +x /mnt/scripts/run.sh /mnt/scripts/build.sh /mnt/scripts/test.sh || true

ENTRYPOINT ["/mnt/scripts/run.sh"]
