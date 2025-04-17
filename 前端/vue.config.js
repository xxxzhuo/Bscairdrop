const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    open: true,
    host: 'localhost',
    port: 8080,
    proxy: {
        '/': {
            target: 'http://127.0.0.1:80',    //2
            changOrigin: true,
            pathRewrite: {    //3
                '^/api': ''
            }
        }
    }
  }
})