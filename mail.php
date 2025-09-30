<?php
if($_SERVER['REQUEST_METHOD'] === 'POST'){
  $name = strip_tags($_POST['name']);
  $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
  $subject = strip_tags($_POST['subject']);
  $message = strip_tags($_POST['message']);

  $to = 'your_email@domain.com';
  $headers = "From: $name <$email>\r\nReply-To: $email\r\n";
  $body = "Name: $name\nEmail: $email\n\n$message";

  if(mail($to, $subject, $body, $headers)){
    echo 'success';
  } else {
    http_response_code(500);
    echo 'error';
  }
}
?>
