pipeline {
    agent {
        docker {
            image 'node:20-bookworm'
        }
    }

    environment {
        NUXT_APP_BASE_URL = '/vuthy-portfolio-v3/'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Type check') {
            steps {
                sh 'npm run check'
            }
        }

        stage('Generate static site') {
            steps {
                sh 'npm run generate'
            }
        }

        stage('Archive Pages artifact') {
            steps {
                archiveArtifacts artifacts: '.output/public/**', fingerprint: true
            }
        }
    }
}