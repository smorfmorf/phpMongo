<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <title>Vue через CDN</title>
    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
</head>

<body>

    <div id="app">
        <h1>{{ message }}</h1>
        <button @click="reverseMessage">Перевернуть</button>
    </div>

    <script>
    const {
        createApp
    } = Vue;

    createApp({
        data() {
            return {
                message: 'Привет, Vue!'
            }
        },
        methods: {
            reverseMessage() {
                this.message = this.message.split('').reverse().join('');
            }
        }
    }).mount('#app');
    </script>

</body>

</html>



<?php
require 'vendor/autoload.php';
// $client = new MongoDB\Client();
// $collecion = $client->test->test;
// $collecion->insertOne(['name' => 'test']);
// $res = $collecion->find()->toArray();
// echo json_encode($res);


?>