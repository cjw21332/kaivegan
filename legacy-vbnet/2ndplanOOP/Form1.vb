Public Class frm
    Dim Margherita1 As Decimal
    Dim VeggieSupreme1 As Decimal
    Dim Mushroom1 As Decimal
    Dim GreenGarden1 As Decimal

    Dim Quinoa1 As Decimal
    Dim Hummus1 As Decimal
    Dim Tempeh1 As Decimal
    Dim DriedFruit1 As Decimal

    Dim VeganCheese1 As Decimal
    Dim Olives1 As Decimal
    Dim BellPeppers1 As Decimal
    Dim Mushrooms1 As Decimal

    Dim OrangeJuice As Decimal
    Dim AppleJuice As Decimal
    Dim MixedBerryJuice As Decimal

    Dim Total As Decimal

    Private Sub btnPlusMG_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusMG.Click
        txtMargherita.Text += 1
    End Sub

    Private Sub btnPlusVS_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusVS.Click
        txtVeggieSupreme.Text += 1
    End Sub

    Private Sub btnPlusMU_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusMU.Click
        txtMushroom.Text += 1
    End Sub

    Private Sub btnPlusGG_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusGG.Click
        txtGreenGarden.Text += 1
    End Sub

    Private Sub btnMinusMG_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusMG.Click
        txtMargherita.Text -= 1
        If txtMargherita.Text <= 0 Then
            txtMargherita.Text = 0
        End If
    End Sub

    Private Sub btnMinusVS_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusVS.Click
        txtVeggieSupreme.Text -= 1
        If txtVeggieSupreme.Text <= 0 Then
            txtVeggieSupreme.Text = 0
        End If
    End Sub

    Private Sub btnMinusMU_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusMU.Click
        txtMushroom.Text -= 1
        If txtMushroom.Text <= 0 Then
            txtMushroom.Text = 0
        End If
    End Sub

    Private Sub btnMinusGG_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusGG.Click
        txtGreenGarden.Text -= 1
        If txtGreenGarden.Text <= 0 Then
            txtGreenGarden.Text = 0
        End If
    End Sub

    Private Sub btnPlusOrangeJuice_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusOrangeJuice.Click
        txtOrangeJuice.Text += 1
    End Sub

    Private Sub btnPlusAppleJuice_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusAppleJuice.Click
        txtAppleJuice.Text += 1
    End Sub

    Private Sub btnPlusMixedBerryJuice_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusMixedBerryJuice.Click
        txtMixedBerryJuice.Text += 1
    End Sub

    Private Sub btnMinusOrangeJuice_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusOrangeJuice.Click
        txtOrangeJuice.Text -= 1
        If txtOrangeJuice.Text <= 0 Then
            txtOrangeJuice.Text = 0
        End If
    End Sub

    Private Sub btnMinusAppleJuice_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusAppleJuice.Click
        txtAppleJuice.Text -= 1
        If txtAppleJuice.Text <= 0 Then
            txtAppleJuice.Text = 0
        End If
    End Sub

    Private Sub btnMinusMixedBerryJuice_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusMixedBerryJuice.Click
        txtMixedBerryJuice.Text -= 1
        If txtMixedBerryJuice.Text <= 0 Then
            txtMixedBerryJuice.Text = 0
        End If
    End Sub

    Private Sub btnTotalOrder_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnTotalOrder.Click
        Margherita1 = txtMargherita.Text * 220
        VeggieSupreme1 = txtVeggieSupreme.Text * 220
        Mushroom1 = txtMushroom.Text * 220
        GreenGarden1 = txtGreenGarden.Text * 200

        Quinoa1 = txt2Quinoa.Text * 190
        Hummus1 = txt2Hummus.Text * 190
        Tempeh1 = txt2Tempeh.Text * 190
        DriedFruit1 = txt2DriedFruit.Text * 190

        VeganCheese1 = txtVeganCheese.Text * 20
        Olives1 = txtOlives.Text * 20
        BellPeppers1 = txtBellPeppers.Text * 20
        Mushrooms1 = txtMushrooms.Text * 20

        OrangeJuice = txtOrangeJuice.Text * 15
        AppleJuice = txtAppleJuice.Text * 15
        MixedBerryJuice = txtMixedBerryJuice.Text * 15

        txtTotal.Text = "P" & Format(Margherita1 + VeggieSupreme1 + Mushroom1 + GreenGarden1 + Margherita9inches + VeggieSupreme9inches + Mushroom9inches + GreenGarden9inches + ExtraCheese + Olives + BellPeppers + Mushrooms + OrangeJuice + AppleJuice + MixedBerryJuice, "0")
    End Sub

    Private Sub btnPrint_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPrint.Click
        lstReceipt.Items.Add("Margherita: P" & Margherita1)
        lstReceipt.Items.Add("Veggie Supreme: P" & VeggieSupreme1)
        lstReceipt.Items.Add("Mushroom Delight: P" & Mushroom1)
        lstReceipt.Items.Add("Green Garden: P" & GreenGarden1)
        lstReceipt.Items.Add("Quinoa: P" & Quinoa1)
        lstReceipt.Items.Add("Hummus: P" & Hummus1)
        lstReceipt.Items.Add("Tempeh: P" & Tempeh1)
        lstReceipt.Items.Add("Dried Fruit: P" & DriedFruit1)
        lstReceipt.Items.Add("Vegan Cheese: P" & VeganCheese1)
        lstReceipt.Items.Add("Olives: P" & Olives1)
        lstReceipt.Items.Add("Bell Peppers: P" & BellPeppers1)
        lstReceipt.Items.Add("Mushrooms: P" & Mushrooms1)
        lstReceipt.Items.Add("Orange Juice: P" & OrangeJuice)
        lstReceipt.Items.Add("Apple Juice: P" & AppleJuice)
        lstReceipt.Items.Add("Mixed Berry Juice: P" & MixedBerryJuice)
    End Sub

    End Sub
End Class
