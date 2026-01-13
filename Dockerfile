# syntax=docker/dockerfile:1
# Use an official Python runtime as a parent image
FROM node:22.16.0

# Set the working directory in the container
WORKDIR app

# Copy the requirements file from the host to the container
COPY . .

# Install any dependencies
RUN npm install

# Copy the rest of the application code into the container
#COPY . .

# Expose the port the app runs on
EXPOSE 8080

# Define the command to run the application
CMD ["node", "app.js"]
