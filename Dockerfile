# --- Base Stage ---
FROM eclipse-temurin:21-jdk-jammy AS base
WORKDIR /app

COPY gradle/ gradle/
COPY gradlew build.gradle settings.gradle ./
RUN chmod +x gradlew && ./gradlew dependencies --no-daemon

# --- Development Stage ---
FROM base AS dev
EXPOSE 8081 5005
ENTRYPOINT ["./gradlew", "bootRun", "--no-daemon"]

# --- Build Stage ---
FROM base AS build
COPY src/ src/
RUN ./gradlew bootJar --no-daemon

# --- Production Stage ---
FROM eclipse-temurin:21-jre-jammy AS prod
WORKDIR /app
COPY --from=build /app/build/libs/*.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
