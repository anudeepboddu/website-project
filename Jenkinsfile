pipeline {
    agent any

    environment {
        IMAGE_NAME = "my-website"
        IMAGE_TAG  = "latest"
    }

    stages {
        stage('Build') {
            steps {
                sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} /home/website-project'
            }
        }

        stage('Test') {
            steps {
                sh 'docker run --rm -p 8080:80 ${IMAGE_NAME}:${IMAGE_TAG} & sleep 2 && curl -sf http://localhost:8080 && docker kill $(docker ps -q)'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker stop my-website-container || true'
                sh 'docker rm my-website-container || true'
                sh 'docker run -d --name my-website-container -p 8080:80 ${IMAGE_NAME}:${IMAGE_TAG}'
            }
        }
    }

    post {
        always {
            sh 'docker rm -f my-website-container || true'
        }
    }
}   
