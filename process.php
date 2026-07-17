<?php
// Устанавливаем заголовок для JSON-ответа
header('Content-Type: application/json');


// Получаем данные из формы (и экранируем для безопасности)
$product = htmlspecialchars($_POST['product'] ?? 'Не указан');
$name = htmlspecialchars($_POST['name'] ?? 'Не указано');
$phone = htmlspecialchars($_POST['phone'] ?? 'Не указан');

// Настройки письма
$to = 'plasdin20@gmail.com'; // Замените на ваш email
$subject = 'Новая заявка с сайта D93 Detailing';

$message = "Поступила новая заявка:\n\n";
$message .= "Товар: $product\n";
$message .= "Имя: $name\n";
$message .= "Телефон: $phone\n";
$message .= "Дата и время: " . date('d.m.Y H:i:s') . "\n";

$headers = 'From: noreply@d93detailing.ru' . "\r\n"; // Замените домен на ваш
$headers .= 'Reply-To: noreply@d93detailing.ru' . "\r\n";
$headers .= 'X-Mailer: PHP/' . phpversion() . "\r\n";
$headers .= 'Content-type: text/plain; charset=utf-8' . "\r\n";


// Отправляем письмо
if (mail($to, $subject, $message, $headers)) {
    // Если письмо отправлено успешно
    echo json_encode([
        'status' => 'success',
        'message' => 'Спасибо! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.'
    ]);
} else {
    // Если произошла ошибка при отправке
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Произошла ошибка. Попробуйте ещё раз или позвоните нам напрямую.'
    ]);
}
?>
