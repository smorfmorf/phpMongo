<?php
header("Content-Type: application/json; charset=utf-8");

// Post данные 
$raw = file_get_contents("php://input");

if (!$raw) {
    http_response_code(400);
    echo json_encode(["error" => "Empty body"]);
    exit;
}

$data = json_decode($raw, true);
if (!$data) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid JSON"]);
    exit;
}

require 'vendor/autoload.php';
$collection = (new MongoDB\Client("mongodb://localhost:27017"))->sdt->plan_stations;

foreach ($data as $station) {
    // Проверяем, есть ли поле loc в данных
    $loc = isset($station['loc']) ? $station['loc'] : "who are you KARL";
    
    $doc = $collection->findOne(["code" => $station['code']]);

    if ($doc) {
        // Документ существует — обновляем поля и массивы
        $collection->updateOne(
            ["code" => $station['code']],
            [
                 // $set — обновляет header, name, loc независимо от того, был документ или нет.
                '$set' => [
                    "header" => $station['header'],
                    "name" => $station['name'],
                    "loc" => $loc
                ],
                 // $addToSet — добавляет hour в массив hours только если его там нет.
                '$addToSet' => [
                    "hours" => $station['hour']
                ],
                 // $pull — удаляет hour из массива noVisualHours, если он там есть.
                '$pull' => [
                    "noVisualHours" => $station['hour']
                ],
            ],
            // upsert: true — если документа с таким code нет, MongoDB создаст новый документ с указанными полями.
            ['upsert' => true]
        );
    } else {
        // Документа нет — создаём новый
        $collection->insertOne([
            "code" => $station['code'],
            "header" => $station['header'],
            "name" => $station['name'],
            "loc" => $loc,
            "hours" => [$station['hour']],
            "noVisualHours" => []
        ]);
    }
}

echo json_encode(["status" => "ok", "count" => count($data)]);