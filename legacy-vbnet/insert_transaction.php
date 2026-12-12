<?php
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Check if the required parameters are set
    if (isset($_POST['transaction_number']) && isset($_POST['total_price']) && isset($_POST['amount_paid']) && isset($_POST['cash_change'])) {
        // Retrieve the posted data
        $transaction_number = $_POST['transaction_number'];
        $total_price = $_POST['total_price'];
        $amount_paid = $_POST['amount_paid'];
        $cash_change = $_POST['cash_change'];

        // Connect to your database (adjust the credentials)
        $servername = "localhost";  // Your server
        $username = "root";  // Your DB username
        $password = "";  // Your DB password
        $dbname = "Kaivegan";  // Your database name

        // Create connection
        $conn = new mysqli($servername, $username, $password, $dbname);

        // Check connection
        if ($conn->connect_error) {
            die("Connection failed: " . $conn->connect_error);
        }

        // SQL to insert data into the transactions table
        $sql = "INSERT INTO transactions (transaction_number, total_price, amount_paid, cash_change) 
                VALUES ('$transaction_number', '$total_price', '$amount_paid', '$cash_change')";

        if ($conn->query($sql) === TRUE) {
            echo "New record created successfully";
        } else {
            echo "Error: " . $sql . "<br>" . $conn->error;
        }

        // Close the connection
        $conn->close();
    } else {
        echo "Missing parameters.";
    }
} else {
    echo "Invalid request method.";
}
?>
