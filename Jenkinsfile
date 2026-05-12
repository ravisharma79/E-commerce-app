
pipeline {
    agent any

    stages {

        stage('Clone') {
            steps {
                git 'YOUR_GITHUB_REPOSITORY_URL'
            }
        }

        stage('Build Backend Image') {
            steps {
                sh 'docker build -t ecommerce-backend ./backend/ECommerce.Api'
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh 'docker build -t ecommerce-frontend ./frontend/ecommerce-client'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker run -d --name backend ecommerce-backend || true'
                sh 'docker run -d --name frontend ecommerce-frontend || true'
            }
        }
    }
}
