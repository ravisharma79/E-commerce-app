pipeline {
    agent { label 'ec2-node' }

    environment {
        BACKEND_IMAGE = "ravisharma7963/ecommerce-api"
        FRONTEND_IMAGE = "ravisharma7963/ecommerce-frontend"

        IMAGE_TAG = "${BUILD_NUMBER}"

        DOCKER_NETWORK = "ecommerce-network"
    }

    stages {

        stage('Clone Repository') {
            steps {
                git branch: 'main',
                url: 'https://github.com/ravisharma79/E-commerce-app.git'
            }
        }

        
        stage('Frontend Lint') {
            steps {
                dir('frontend/ecommerce-client') {
                    sh 'npm install'
                    sh 'npm run lint || true'
                }
            }
        }


        stage('Backend Build Check') {
            steps {
                dir('backend/ECommerce.Api') {
                    sh 'dotnet restore'
                    sh 'dotnet build'
                }
            }
        }

        stage('Build Backend Docker Image') {
            steps {
                sh """
                docker build \
                -f backend/ECommerce.Api/Dockerfile \
                -t ${BACKEND_IMAGE}:${IMAGE_TAG} \
                -t ${BACKEND_IMAGE}:latest .
                """
            }
        }


        stage('Build Frontend Docker Image') {
            steps {
                sh """
                docker build \
                -f frontend/ecommerce-client/Dockerfile \
                -t ${FRONTEND_IMAGE}:${IMAGE_TAG} \
                -t ${FRONTEND_IMAGE}:latest .
                """
            }
        }

        stage('DockerHub Login') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {

                    sh 'echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin'
                }
            }
        }

        stage('Push Backend Image') {
            steps {
                sh """
                docker push ${BACKEND_IMAGE}:${IMAGE_TAG}
                docker push ${BACKEND_IMAGE}:latest
                """
            }
        }

        stage('Push Frontend Image') {
            steps {
                sh """
                docker push ${FRONTEND_IMAGE}:${IMAGE_TAG}
                docker push ${FRONTEND_IMAGE}:latest
                """
            }
        }

        stage('Deploy Containers') {
            steps {

                sh """
                docker network inspect ${DOCKER_NETWORK} >/dev/null 2>&1 || \
                docker network create ${DOCKER_NETWORK}
                """

                // STOP OLD CONTAINERS

                sh 'docker rm -f ecommerce-api || true'
                sh 'docker rm -f ecommerce-frontend || true'

                // RUN BACKEND

                sh """
                docker run -d \
                --name ecommerce-api \
                --network ${DOCKER_NETWORK} \
                --add-host=host.docker.internal:host-gateway \
                -p 5000:8080 \
                ${BACKEND_IMAGE}:latest
                """

                // RUN FRONTEND

                sh """
                docker run -d \
                --name ecommerce-frontend \
                --network ${DOCKER_NETWORK} \
                -p 3000:80 \
                ${FRONTEND_IMAGE}:latest
                """
            }
        }
    }

    post {

        success {
            echo 'Deployment Successful'
        }

        failure {
            echo 'Pipeline Failed'
        }
    }
}