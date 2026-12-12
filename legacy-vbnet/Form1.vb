Imports System.Net
Imports System.IO
Public Class Frm
    ' Store product prices and quantities in dictionaries
    Dim productPrices As New Dictionary(Of String, Decimal) From {
        {"Margherita", 220}, {"VeggieSupreme", 220}, {"MushroomDelight", 220}, {"GreenGarden", 200},
        {"Quinoa", 190}, {"Hummus", 190}, {"Tempeh", 190}, {"DriedFruit", 190},
        {"VeganCheese", 20}, {"Olives", 20}, {"BellPeppers", 20}, {"Mushrooms", 20},
        {"OrangeJuice", 15}, {"AppleJuice", 15}, {"MixedBerryJuice", 15}
    }

    Dim productQuantities As New Dictionary(Of String, Integer)

    ' Initialize dictionaries and quantities
    Private Sub Frm_Load(sender As Object, e As EventArgs) Handles MyBase.Load
        For Each product In productPrices.Keys
            productQuantities(product) = 0
        Next
    End Sub

    ' Update product quantities dynamically
    Private Sub UpdateQuantity(product As String, change As Integer, textBox As TextBox)
        If productQuantities.ContainsKey(product) Then
            productQuantities(product) = Math.Max(0, productQuantities(product) + change)
            textBox.Text = productQuantities(product).ToString()
            UpdateTotal()
        End If
    End Sub

    ' Calculate total price and update the total text box
    Private Sub UpdateTotal()
        Dim total As Decimal = productQuantities.Sum(Function(kvp) productPrices(kvp.Key) * kvp.Value)
        txtTotalPurchased.Text = $"P{total:0.00}"
    End Sub

    ' Populate the receipt dynamically
    Private Sub UpdateReceipt()
        lstReceipt.Items.Clear()
        lstReceipt.Items.Add($"{"Product",-15}{"Qty",-5}{"Total"}")
        lstReceipt.Items.Add(New String("="c, 35)) ' Adds a line separator
        For Each product In productQuantities.Keys
            If productQuantities(product) > 0 Then
                Dim line = $"{product,-15}{productQuantities(product),-5}P{productPrices(product) * productQuantities(product):0.00}"
                lstReceipt.Items.Add(line)
            End If
        Next
    End Sub

    ' Handle all plus/minus button clicks dynamically
    Private Sub QuantityButton_Click(sender As Object, e As EventArgs) Handles btnPlusMG.Click, btnMinusMG.Click, btnPlusVS.Click, btnMinusVS.Click, btnMinusMU.Click, btnPlusMU.Click, btnMinusGG.Click, btnPlusGG.Click, btnMinusQuinoa.Click, btnPlusQuinoa.Click, btnMinusHummus.Click, btnPlusHummus.Click, btnMinusTempeh.Click, btnPlusTempeh.Click, btnMinusDF.Click, btnPlusDF.Click, btnMinusVC.Click, btnPlusVC.Click, btnMinusOlives.Click, btnPlusOlives.Click, btnPlusMushrooms.Click, btnMinusMushrooms.Click, btnMinusBellpeppers.Click, btnPlusBellpeppers.Click, btnMinusOrangeJuice.Click, btnPlusOrangeJuice.Click, btnMinusAppleJuice.Click, btnPlusAppleJuice.Click, btnMinusMixedBerryJuice.Click, btnPlusMixedBerryJuice.Click
        Dim button = DirectCast(sender, Button)
        Dim product As String = button.Tag.ToString() ' Store product name in the button's Tag property
        Dim change As Integer = If(button.Name.Contains("Plus"), 1, -1)

        ' Find the corresponding TextBox based on the button name
        Dim textBoxName As String = "txt" & product
        Dim textBox = Me.Controls.Find(textBoxName, True).FirstOrDefault()

        If textBox IsNot Nothing Then
            UpdateQuantity(product, change, DirectCast(textBox, TextBox))
        End If
    End Sub

    ' Print the receipt
    Private Sub BtnPrint_Click(sender As Object, e As EventArgs) Handles BtnPrint.Click
        ' Calculate the total price
        Dim total As Decimal = productQuantities.Sum(Function(kvp) productPrices(kvp.Key) * kvp.Value)
        UpdateReceipt()

        ' Generate a transaction number (e.g., use a timestamp or random number)
        Dim transactionNumber As String = "TXN" & DateTime.Now.ToString("yyyyMMddHHmmss")

        ' Retrieve the amount paid and calculate the cash change
        Dim amountPaid As Decimal
        If Not Decimal.TryParse(txtAmountPaid.Text, amountPaid) Then
            MessageBox.Show("Please enter a valid amount paid.", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error)
            Return
        End If

        Dim cashChange As Decimal = amountPaid - total
        If cashChange < 0 Then
            MessageBox.Show("Insufficient payment. Please pay the full amount.", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error)
            Return
        End If
        txtChange.Text = $"P{cashChange:0.00}"

        ' Send transaction details to the PHP script
        Dim url As String = "http://localhost/Kaivegan/insert_transaction.php"
        Dim postData As String = "transaction_number=" & transactionNumber & "&total_price=" & total.ToString("0.00") &
                             "&amount_paid=" & amountPaid.ToString("0.00") & "&cash_change=" & cashChange.ToString("0.00")

        ' Create a POST request to send the data to the PHP script
        Dim request As WebRequest = WebRequest.Create(url)
        request.Method = "POST"
        request.ContentType = "application/x-www-form-urlencoded"
        Dim data As Byte() = System.Text.Encoding.ASCII.GetBytes(postData)
        request.ContentLength = data.Length

        ' Send the request data to the PHP script
        Using stream As Stream = request.GetRequestStream()
            stream.Write(data, 0, data.Length)
        End Using

        ' Get the response from the PHP script and handle it
        Using response As WebResponse = request.GetResponse()
            Using reader As New StreamReader(response.GetResponseStream())
                Dim responseText As String = reader.ReadToEnd()
                MessageBox.Show(responseText) ' Show the response from the PHP script
            End Using
        End Using
    End Sub

    ' Clear all data
    Private Sub BtnClear_Click(sender As Object, e As EventArgs) Handles BtnClear.Click
        For Each product In productQuantities.Keys
            productQuantities(product) = 0
        Next
        txtTotalPurchased.Text = "P0.00"
        lstReceipt.Items.Clear()

        ' Clear all text boxes
        For Each control In Me.Controls
            If TypeOf control Is TextBox Then
                DirectCast(control, TextBox).Text = "0"
            End If
        Next
    End Sub
    Private Sub BtnCalculateChange_Click(sender As Object, e As EventArgs) Handles btnCalculateChange.Click
        ' Retrieve the total amount
        AddHandler btnCalculateChange.Click, AddressOf BtnCalculateChange_Click
        Dim total As Decimal
        Dim amountPaid As Decimal

        ' Parse total
        If Not Decimal.TryParse(txtTotalPurchased.Text.Replace("P", ""), total) Then
            MessageBox.Show("Invalid total amount.", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error)
            Return
        End If
        ' Parse amount paid
        If Not Decimal.TryParse(txtAmountPaid.Text, amountPaid) Then
            MessageBox.Show("Please enter a valid amount paid.", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error)
            Return
        End If
        ' Calculate change
        Dim change As Decimal = amountPaid - total
        If change < 0 Then
            MessageBox.Show("Insufficient payment. Please pay the full amount.", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error)
        Else
            txtChange.Text = $"P{change:0.00}"
        End If
    End Sub
    Private Sub TxtAmountPaid_KeyPress(sender As Object, e As KeyPressEventArgs) Handles txtAmountPaid.KeyPress
        ' Allow only numbers, the decimal point, and control keys (e.g., backspace)
        If Not Char.IsControl(e.KeyChar) AndAlso Not Char.IsDigit(e.KeyChar) AndAlso e.KeyChar <> "." Then
            e.Handled = True
        End If

        ' Only allow one decimal point
        If e.KeyChar = "." AndAlso DirectCast(sender, TextBox).Text.Contains(".") Then
            e.Handled = True
        End If
    End Sub

    ' Exit the application
    Private Sub BtnExit_Click(sender As Object, e As EventArgs) Handles BtnExit.Click
        Me.Close()
    End Sub
End Class
