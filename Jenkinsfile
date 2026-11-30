
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Check Environment') {
            steps {
                sh 'node -v'
                sh 'npm -v'
                sh 'git --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Build Portfolio') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Verify Build') {
            steps {
                sh 'test -f .output/server/index.mjs'
                sh 'du -sh .output'
            }
        }

        stage('Archive Artifacts') {
            steps {
                archiveArtifacts artifacts: '.output/**'
            }
        }
    }

    post {
        success {
            echo 'Portfolio CI SUCCESS!'
        }

        failure {
            echo 'Portfolio CI FAILED!'
        }
    }
}
