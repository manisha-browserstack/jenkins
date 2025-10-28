pipeline {
  agent any
  environment {
    BROWSERSTACK_USERNAME = credentials('BROWSERSTACK_USERNAME')
    BROWSERSTACK_ACCESS_KEY = credentials('BROWSERSTACK_ACCESS_KEY')
  }
  stages {
    stage('Install Dependencies') {
      steps {
        sh 'npm install'
      }
    }
    stage('Run BrowserStack Test') {
      steps {
        sh 'npx wdio conf/wdio.browserstack.conf.js'
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'reports/**/*.xml', fingerprint: true
    }
  }
}
