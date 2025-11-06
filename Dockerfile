FROM mcr.microsoft.com/playwright:v1.48.0-jammy

WORKDIR /app
COPY package*.json ./
RUN apt-get update && apt-get install -y openjdk-11-jre && apt-get clean
RUN npm ci
COPY . .

CMD ["sh", "-c", "npx playwright test && npx allure generate allure-results --clean -o allure-report"]
