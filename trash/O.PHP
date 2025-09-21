<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>
    <form action="" method="post">
        <input type="text" name="userName">
        <input type="text" name="email">
        <textarea name="message"></textarea>
        <button type="submit">Отправить</button>
    </form>
</body>

</html>

<?php

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
   print_r($_POST); // Для вывода массивов и объектов
}
?>



<?php
    echo '<hr> ';



    $num = array(1,2,3,4,5);
    print_r($num);
    echo '<hr> ';
    var_dump($num);

    echo strlen('wadawd123');


    // асициотивный массив вместо Index - ключ => значение  типо объект в js 
    $obj = [
        "name" => "John",
        "age" => 30
    ];

    echo $obj["name"];

    echo '<hr> ';


$array = [
  "name" => "Иван",
  "age" => 30
];
// один и тот же кусок кода - функция (создает локальную область видимости, вне функции глобальные), если хотим чтобы переменная сохраняла свое состояние при каждом вызове функции ее нужно сделать static, при require-код берет и встраивается внутрь файла (копируется типо и вставляется)
$keys = array_keys($array);
for ($i = 0; $i < count($keys); $i++) {
    $key = $keys[$i];
    echo "$key: {$array[$key]}\n";
}

echo count($array);

foreach ($array as $key => $value) {
    echo "$key: $value \n";
}

$char = md5('test');
print_r($char);


echo '<hr> ';
echo '<div style="color: red; font-size: 20px"> ';

//! Отправка email@ на dev сервере почта не уходит
$message = 'Hack';
$to = "mmaxim0@mail.ru";
$from = "mega///.com";

$subject = "=?utf-8?b?".base64_encode($message)."?=";
$headers = "From: $from\r\nReply-To: $from\r\nContent-type: text/html; charset=utf-8\r\n";
mail($to, $subject, $message, $headers);

//! Работа с датой
echo date('Y-m-d H:i:s') . ' - ' . time();
// time(); - кол-во сек с 1 января 1970 года- unix систем эпоха начата 
// echo date('Y-m-d H:i:s', strtotime('next year'));
echo '</div> <hr > ';



//! работа с файлами 
$filename = 'test.txt';
$file = fopen($filename, 'r');
// fwrite($file, "\ntest asoska");
$content = fread($file, filesize($filename));
fclose($file);

echo "<br>";

echo file_get_contents("test.txt");
echo "<br>";

echo file_exists(__DIR__.'/test.txt');
echo __DIR__;

echo "<pre> $content </pre>";
echo "<div>1                 23</div>";
echo '<hr > ';





echo '<hr > ';
echo '<hr > ';
echo '<hr > ';
echo '<hr > ';






$userName = "Max";
setcookie("userName", $userName, time() + 5);
print_r($_COOKIE);

echo "<br>";


class Person {
    public $name;
    public $age;

    public static $test = "test";

    public function __construct($name, $age) {
        echo "\n Функция конструктор вызвана\n";
        $this->name = $name;
        $this->age = $age;
    }

    public static function test() {
        echo "\n Функция статик вызвана\n" . self::$test;
    }
}

$person = new Person("Max", 22);

echo $person->name;
echo $person->age;

echo "<br>";
Person::test();
echo "<br>";
class NanoT9 extends Person {
 public $machine;

//  перезаписали метод конструктора и вызвали родительский конструктор
    public function __construct( $name,  $age,  $machine) {
        parent::__construct($name, $age);
        $this->machine = $machine;
    }

}

$T9 = new NanoT9("T9 терминатор", 10, 'Machine-T9');
echo $T9->name;
echo $T9->age;
echo $T9->machine;








echo '<hr > ';
echo '<hr > ';
echo '<hr > ';
echo '<hr > ';





//* Для сравнения:
// self:: всегда указывает на класс, в котором написан код (текущий класс).
// static:: указывает на класс, из которого вызван метод (класс вызова, с учётом наследования).
// Это называется жёсткая привязка (self::) и позднее статическое связывание (static::).

class Car {
    public string $brand;
    public string $color;
    public int $year;
    public static $wheels = 4;

    public function __construct(string $brand, string $color, int $year) {
        $this->brand = $brand;
        $this->color = $color;
        $this->year = $year;
    }

    public function drive(): void {
        echo "Машина {$this->brand} едет. Цвет: {$this->color}, год: {$this->year}, колес: " . self::$wheels . "\n";
    }

    public function getAge(int $currentYear): int {
        return $currentYear - $this->year;
    }
}

class ElectricCar extends Car {
    public $batteryLevel;

    public function charge() {
        echo "Заряжается...\n";
    }
}

$tesla = new ElectricCar("Tesla", "черный", 2022);
$tesla->charge();
echo '<br>';
$car = new Car("BMW", "синий", 2020);
$car->drive();
echo "Возраст машины: " . $car->getAge(2025) . " лет";

    echo '<hr> ';








    
    
class A {
    public static function who() {
        echo "Класс: " . get_called_class() . "\n";
    }

    public static function test() {
        echo "static:: в классе: " . get_called_class() . "\n";
        static::who();
    }
}

class B extends A {}

B::test();
?>