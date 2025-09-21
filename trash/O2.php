<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>
    <?php
echo $_SERVER['REQUEST_METHOD'].',' . "<br/>";
echo '"audio/mp3"' . "<br/>";

// if ($_SERVER['REQUEST_METHOD'] === 'POST') {
//     echo "Получено: " . $_POST['email'];
// }

//1 Переменные
$name = 'max';
$name = 666;
echo 2**4;
echo "<br/> ododood {$name}123 dodod <br/>";

class Person {
    public $name;
    public $age;
    
    public function __construct($name, $age) {
        $this->name = $name;
        $this->age = $age;
    }
    
    function greet() {
        echo "Hi, I'm {$this->name} and I'm {$this->age} years old.";
    }
}

$john = new Person("John", 30);
$john->greet();  // Hi, I'm John and I'm 30 years old.
$kron = new Person("kron", 30);

echo "<br/>";
echo "<pre>";
print_r($kron);
echo "</pre>";

echo "<pre>";
var_dump($kron);
echo "</pre>";

$obj = [
    "name" => "John",
    "age" => 30
];

echo "<pre>";
print_r($obj);
echo "</pre>";

$testObj = new stdClass();
$testObj->name = "test_OBJ";
$testObj->age = 60;

echo "<pre>";
print_r($testObj);
echo "</pre>";


?>



    <form method="POST">
        <input type="text" name="email">
        <button type="submit">ОК</button>
    </form>
    -------------------------------------------
    <!-- 2.2 Пример формы и обработка POST в одном файле -->
    <?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Обработка данных формы
    $name = $_POST['name'];
    echo "Hi, $name! Thanks for submitting the form.";
} else {
    // Показ формы
    echo '
    <form method="POST" action="">
        Name: <input type="text" name="name" />
        <input type="submit" value="Send" />
    </form>
    ';
}
?>
    <!-- 2.3 Работа с куки -->
    <?php
// Установка куки на 1 час
setcookie("user", "John", time() + 3600);

// Чтение куки
if (isset($_COOKIE['user'])) {
    echo "Hello, " . $_COOKIE['user'];
} else {
    echo "No user cookie set.";
}
?>


    <!-- 2.4 Работа с базой данных (MySQL) через PDO -->
    <?php
// Подключение к БД
$dsn = "mysql:host=localhost;dbname=khabmeteo;charset=utf8";
$user = "root";
$password = "";

try {
    $pdo = new PDO($dsn, $user, $password);
    
    // Запрос
    $stmt = $pdo->prepare("SELECT * FROM uv_levels WHERE id = :id");
    $stmt->execute(['id' => 1]);
    
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        echo "lvl uvi: " . $user['level'];
    } else {
        echo "User not found.";
    }
    
} catch (PDOException $e) {
    echo "DB Error: " . $e->getMessage();
}
?>
    <!-- http://localhost:7777/task -->

    <?php 

// $response = file_get_contents('http://localhost:7777/task');
// $data = json_decode($response, true);
// echo json_encode($data);
// echo "<pre>";
// print_r($data);
// echo "</pre>";
?>


</body>

</html>