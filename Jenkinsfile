
pipeline {

    agent any

    stages {

        stage('Git Checkout') {
            steps {
                echo 'Downloading source code from GitHub'
                checkout scm
            }
        }

        stage('Maven Build') {
            steps {
                echo 'Building application using Maven'
                sh 'mvn clean package'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Creating Docker image'
                sh 'docker build -t word-checker:latest .'
            }
        }

        stage('Docker Deploy') {
            steps {
                echo 'Deploying application'

                sh '''
                    docker rm -f word-checker || true

                    docker run -d \
                    --name word-checker \
                    --restart unless-stopped \
                    -p 8081:80 \
                    word-checker:latest
                '''
            }
        }

    }

    post {
        success {
            echo 'APPLICATION DEPLOYED SUCCESSFULLY!'
        }

        failure {
            echo 'BUILD FAILED - CHECK JENKINS CONSOLE OUTPUT'
        }
    }
}
