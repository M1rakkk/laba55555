# Этап сборки - используем multi-arch образ
FROM maven:3.9.6-amazoncorretto-17 AS builder

WORKDIR /app

COPY pom.xml .
RUN mvn dependency:go-offline -B

COPY src ./src
RUN mvn clean package -DskipTests

# Финальный этап - используем slim образ для уменьшения размера
FROM amazoncorretto:17-alpine

WORKDIR /app

COPY --from=builder /app/target/*.jar app.jar

# Создаем непривилегированного пользователя
RUN addgroup -S springboot && adduser -S springboot -G springboot

RUN mkdir -p /app/config && \
    chown -R springboot:springboot /app

USER springboot

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]