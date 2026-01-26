# Step 1: Use an OpenJDK base image
FROM eclipse-temurin:21-jdk-alpine

# Step 2: Set the working directory inside the container
WORKDIR /app

# Step 3: Copy the jar file from your target folder to the container
# Note: You must run 'mvn clean package' first to generate this jar
COPY target/hospitalmanagementsystem-0.0.1-SNAPSHOT.jar app.jar

# Step 4: Expose the port your backend runs on
EXPOSE 8080

# Step 5: Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]