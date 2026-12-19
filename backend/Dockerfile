FROM maven:3.9.9-eclipse-temurin-21-alpine AS build
WORKDIR /build
COPY backend/pom.xml .
RUN mvn dependency:go-offline -B
COPY backend/src ./src
RUN mvn clean package -DskipTests -B

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
RUN apk add --no-cache curl \
 && addgroup -S roro \
 && adduser -S roro -G roro
COPY --from=build /build/target/roro-placement-backend-1.0.0.jar /app/app.jar
COPY index.html login.html signup.html forgot-password.html patterns.html prepare.html dashboard.html mentor.html admin.html /app/web/
COPY css /app/web/css
COPY js /app/web/js
RUN mkdir -p /app/uploads && chown -R roro:roro /app
USER roro

ENV APP_STATIC_WEB_DIR=/app/web
ENV APP_UPLOADS_DIR=/app/uploads
ENV JAVA_TOOL_OPTIONS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0"

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=45s --retries=3 \
  CMD sh -c 'curl -fsS "http://127.0.0.1:${PORT:-${SERVER_PORT:-8080}}/actuator/health" || exit 1'
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
