pipeline {
    agent any

    environment {
        IMAGE_NAME = "resume-site"
        IMAGE_TAG  = "${env.BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install deps') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Type Check') {
            steps {
                sh 'npm run typecheck'
            }
        }

        stage('Test') {
            steps {
                sh 'npm run test:run'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Docker Build') {
            steps {
                sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} -t ${IMAGE_NAME}:latest ."
            }
        }

        // Enable once a container registry is chosen.
        // stage('Docker Push') {
        //     steps {
        //         withCredentials([usernamePassword(credentialsId: 'REGISTRY_CREDS', usernameVariable: 'REGISTRY_USER', passwordVariable: 'REGISTRY_PASS')]) {
        //             sh "docker login <registry> -u $REGISTRY_USER -p $REGISTRY_PASS"
        //             sh "docker push <registry>/${IMAGE_NAME}:${IMAGE_TAG}"
        //         }
        //     }
        // }
    }

    post {
        always {
            cleanWs()
        }
    }
}
