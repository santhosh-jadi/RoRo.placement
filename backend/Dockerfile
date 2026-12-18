FROM maven:3.9.9-eclipse-temurin-21-alpine AS build
WORKDIR /build
COPY backend/pom.xml .
RUN mvn dependency:go-offline -B
COPY backend/src ./src
RUN mvn clean package -DskipTests -B

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
RUN addgroup -S roro && adduser -S roro -G roro
COPY --from=build /build/target/roro-placement-backend-1.0.0.jar /app/app.jar
COPY index.html login.html signup.html forgot-password.html patterns.html prepare.html dashboard.html mentor.html admin.html /app/web/
COPY css /app/web/css
COPY js /app/web/js
COPY DSA_Problem_Practice_Sheet.pdf /app/web/
RUN mkdir -p /app/uploads && chown -R roro:roro /app
USER roro

ENV SERVER_PORT=8080
ENV APP_STATIC_WEB_DIR=/app/web
ENV APP_UPLOADS_DIR=/app/uploads

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
