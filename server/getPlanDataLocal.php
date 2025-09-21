<?php
header('Content-Type: application/json; charset=utf-8');
date_default_timezone_set("UTC");

require 'vendor/autoload.php'; // MongoDB\Client
use MongoDB\Client;




// ==========================
// вызов как API
// ==========================
// Проверяем, передан ли параметр time
$time = isset($_GET['time']) ? $_GET['time'] : '';

if ($time) {
    $result = getPlanDataLocal($time);
    echo json_encode($result, JSON_UNESCAPED_UNICODE);
} else {
    echo json_encode(["error" => "Не передан параметр time"], JSON_UNESCAPED_UNICODE);
}

// передаем дату вручную
// $time = "2025-09-15T12:00:00Z";

// $result = getPlanDataLocal($time);
// print_r($result);  // выводит массив с планом


function getPlanDataLocal(string $timeIso)
{
    try {
        // ==========================
        // 1. Парсим дату
        // ==========================
        $time = new DateTime($timeIso, new DateTimeZone("UTC"));
        $hour = (int)$time->format("H");
        $now = new DateTime($time->format("Y-m-d H:00:00"), new DateTimeZone("UTC"));

        $fullHour = str_pad($hour, 2, "0", STR_PAD_LEFT);
        // $SDTTableName = "rpa_rep_" . $now->format("dm y"); 
        // TODO не забыть изменить 
        $SDTTableName = "rpa_rep_240725";
        $SDTTableName = str_replace(" ", "", $SDTTableName);
        $timeStr = $now->format("d") . $fullHour . "00";

        // ==========================
        // 2. Хэдеры (аналог planSDTHeaders)
        // ==========================
        $planSDTHeaders = [
            "СМРА90ХББД",
            "СИРА90ХББД",
            "СМРА91ХБ",
            "СИРА91ХБ"
        ];

        // ==========================
        // 3. Станции из Mongo
        // ==========================
        $mongo = new Client("mongodb://localhost:27017");
        $stationCol = $mongo->selectCollection("sdt", "old_plan_stations");
        $stList = $stationCol->find(["hours" => $hour])->toArray();

        $dataStations = [];
        $updatesStations = [];
        $lateStations = [];
        $noDataStations = [];
        $noVisualStations = [];
        $totalPlan = [];
        $absentStations = [];
        $totalData = 0;
        $TotalNIL = 0;

        foreach ($stList as $st) {
            $totalPlan[] = $st["code"];
            $absentStations[] = $st["code"];
            $dataStations[] = [
                $st["code"],   // 0
                [],            // 1 DAT
                [],            // 2 NIL
                $st["name"],   // 3
                $st["noVisualHours"] ?? [] // 4
            ];
        }

        // ==========================
        // 4. Данные из MySQL
        // ==========================
        $pdo = new PDO("mysql:host=10.8.3.182;dbname=meteo;charset=utf8", "habwrf", "10model@@", [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
        ]);

        $headerFilter = [];
        foreach ($planSDTHeaders as $h) {
            $headerFilter[] = "msg_key LIKE '%$h%'";
        }
        $headerFilterStr = "(" . implode(" OR ", $headerFilter) . ")";

        $sql = "SELECT * FROM $SDTTableName WHERE otg = :time AND $headerFilterStr ORDER BY time";
        $stmt = $pdo->prepare($sql);
        $stmt->execute(["time" => $timeStr]);

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $stationCode = $row["station_code"] ?? $row["st_code"] ?? $row[3];
            $msgType = $row["msg_type"] ?? $row[8];
            $telDate = new DateTime($row["tel_time"] ?? $row[13]);
            $msgText = $row["msg_text"] ?? $row[16];

            foreach ($dataStations as &$ds) {
                if ($ds[0] === $stationCode) {
                    $upd = false;
                    $noVisual = false;

                    if ($msgType === "NIL") {
                        $ds[2][] = $telDate->format("Y-m-d H:i:s");
                        if (count($ds[2]) >= 2 || count($ds[1]) > 0) {
                            $upd = true;
                            $updatesStations[] = [$stationCode, [$msgText], [$telDate->format("Y-m-d H:i:s")], $ds[3]];
                        }
                    } else {
                        // проверка на "no visual"
                        $visualCheck = preg_split('/\s+/', trim($msgText));
                        if (isset($visualCheck[1][3]) && $visualCheck[1][3] === '/' && $visualCheck[1][4] === '/') {
                            $noVisual = true;
                        }
                        $ds[1][] = $telDate->format("Y-m-d H:i:s");
                        $upd = true;
                        $updatesStations[] = [$stationCode, [$msgText], [$telDate->format("Y-m-d H:i:s")], $ds[3]];
                    }

                    if (!$upd && ($telDate->getTimestamp() - $now->getTimestamp()) > 900) {
                        $lateStations[] = [$stationCode, $telDate->format("Y-m-d H:i:s"), $ds[3]];
                    }
                    if ($noVisual) {
                        $noVisualStations[] = [$stationCode, [$msgText], [$telDate->format("Y-m-d H:i:s")], $ds[3]];
                    }
                }
            }
        }

        // ==========================
        // 5. Пост-обработка
        // ==========================
        foreach ($dataStations as $ds) {
            $datCount = count($ds[1]);
            $nilCount = count($ds[2]);
            if ($datCount === 0 && $nilCount === 0) {
                $lateStations[] = [$ds[0], "", $ds[3]];
            }
            if ($datCount === 0) {
                $noDataStations[] = [$ds[0], $ds[3]];
            }
            if ($datCount === 0 && $nilCount > 0) {
                $TotalNIL++;
            }
            if ($datCount > 0) {
                $totalData++;
            }
        }

        // ==========================
        // 6. Ответ
        // ==========================
        return [
            "plan" => count($totalPlan),
            "NIL" => $TotalNIL,
            "DAT" => $totalData,
            "updates" => $updatesStations,
            "noData" => $noDataStations,
            "lates" => $lateStations,
            "noVisual" => $noVisualStations,
            "stationsDetails" => $dataStations,
            "pageTitle" => "Данные за {$hour} ч. (" . $now->format("d M") . ")"
        ];

    } catch (Exception $ex) {
        return ["error" => $ex->getMessage()];
    }
}