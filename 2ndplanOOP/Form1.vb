Public Class frm
    Dim Meatlovers11inches As Decimal
    Dim Loaded11inches As Decimal
    Dim Luncheon11inches As Decimal
    Dim Three11inches As Decimal

    Dim Meatlovers9inches As Decimal
    Dim Loaded9inches As Decimal
    Dim Luncheon9inches As Decimal
    Dim Three9inches As Decimal

    Dim Cheese As Decimal
    Dim Meat As Decimal
    Dim Hotdog As Decimal
    Dim Vegies As Decimal

    Dim Coke As Decimal
    Dim Royal As Decimal
    Dim Sprite As Decimal

    Dim Total As Decimal



    Private Sub btnPlusMD_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusMD.Click
        txtMeatlovers.Text += 1
    End Sub

    Private Sub btnPlusLH_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusLH.Click
        txtLoaded.Text += 1
    End Sub

    Private Sub btnPlusLM_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusLM.Click
        txtLuncheon.Text += 1
    End Sub

    Private Sub btnPlusTK_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusTK.Click
        txtThree.Text += 1
    End Sub

    Private Sub btnMinusMD_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusMD.Click
        txtMeatlovers.Text -= 1
        If txtMeatlovers.Text <= 0 Then
            txtMeatlovers.Text = 0
        End If
    End Sub

    Private Sub btnMinusLH_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusLH.Click
        txtLoaded.Text -= 1
        If txtLoaded.Text <= 0 Then
            txtLoaded.Text = 0
        End If
    End Sub

    Private Sub btnMinusLM_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusLM.Click
        txtLuncheon.Text -= 1
        If txtLuncheon.Text <= 0 Then
            txtLuncheon.Text = 0
        End If
    End Sub

    Private Sub btnMinusTK_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusTK.Click
        txtThree.Text -= 1
        If txtThree.Text <= 0 Then
            txtThree.Text = 0
        End If
    End Sub

    Private Sub btn2PlusMD_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btn2PlusMD.Click
        txt2Meatlovers.Text += 1
    End Sub

    Private Sub btn2PlusLH_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btn2PlusLH.Click
        txt2Loaded.Text += 1
    End Sub

    Private Sub btn2PlusLM_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btn2PlusLM.Click
        txt2Luncheon.Text += 1
    End Sub

    Private Sub btn2PlusTK_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btn2PlusTK.Click
        txt2Three.Text += 1
    End Sub

    Private Sub btn2MinusMD_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btn2MinusMD.Click
        txt2Meatlovers.Text -= 1
        If txt2Meatlovers.Text <= 0 Then
            txt2Meatlovers.Text = 0
        End If
    End Sub

    Private Sub btn2MinusLH_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btn2MinusLH.Click
        txt2Loaded.Text -= 1
        If txt2Loaded.Text <= 0 Then
            txtLoaded.Text = 0
        End If
    End Sub

    Private Sub btn2MinusLM_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btn2MinusLM.Click
        txt2Luncheon.Text -= 1
        If txt2Luncheon.Text <= 0 Then
            txtLuncheon.Text = 0
        End If
    End Sub

    Private Sub btn2MinusTK_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btn2MinusTK.Click
        txt2Three.Text -= 1
        If txt2Three.Text <= 0 Then
            txt2Three.Text = 0
        End If
    End Sub

    Private Sub btnPlusCheese_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusExtraSpice1.Click
        txtExtraSpice1.Text += 1
    End Sub

    Private Sub btnPlusMeat_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusExtraspice2.Click
        txtMeat.Text += 1
    End Sub

    Private Sub btnPlusHotdog_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusHotdog.Click
        txtHotdog.Text += 1
    End Sub

    Private Sub btnPlusVegies_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusVegies.Click
        txtVegies.Text += 1
    End Sub

    Private Sub btnMinusCheese_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusExtraSpice.Click
        txtExtraSpice1.Text -= 1
        If txtExtraSpice1.Text <= 0 Then
            txtExtraSpice1.Text = 0
        End If
    End Sub

    Private Sub btnMinusMeat_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusMeat.Click
        txtMeat.Text -= 1
        If txtMeat.Text <= 0 Then
            txtMeat.Text = 0
        End If
    End Sub

    Private Sub btnMinusHotdog_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusHotdog.Click
        txtHotdog.Text -= 1
        If txtHotdog.Text <= 0 Then
            txtHotdog.Text = 0
        End If
    End Sub

    Private Sub btnMinusVegies_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusVegies.Click
        txtVegies.Text -= 1
        If txtVegies.Text <= 0 Then
            txtVegies.Text = 0
        End If
    End Sub

    Private Sub btnPlusCoke_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusCoke.Click
        txtCoke.Text += 1
    End Sub

    Private Sub btnPlusRoyal_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusRoyal.Click
        txtRoyal.Text += 1
    End Sub

    Private Sub btnPlusSprite_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPlusSprite.Click
        txtSprite.Text += 1
    End Sub

    Private Sub btnMinusCoke_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusCoke.Click
        txtCoke.Text -= 1
        If txtCoke.Text <= 0 Then
            txtCoke.Text = 0
        End If
    End Sub

    Private Sub btnMinusRoyal_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusRoyal.Click
        txtRoyal.Text -= 1
        If txtRoyal.Text <= 0 Then
            txtRoyal.Text = 0
        End If
    End Sub

    Private Sub btnMinusSprite_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnMinusSprite.Click
        txtSprite.Text -= 1
        If txtSprite.Text <= 0 Then
            txtSprite.Text = 0
        End If
    End Sub

    Private Sub btnTotalOrder_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnTotalOrder.Click
        Meatlovers11inches = txtMeatlovers.Text * 220
        Loaded11inches = txtLoaded.Text * 220
        Luncheon11inches = txtLoaded.Text * 220
        Three11inches = txtThree.Text * 200

        Meatlovers9inches = txt2Meatlovers.Text * 190
        Loaded9inches = txt2Loaded.Text * 190
        Luncheon9inches = txt2Luncheon.Text * 190
        Three9inches = txt2Three.Text * 190

        Cheese = txtExtraSpice1.Text * 20
        Meat = txtMeat.Text * 20
        Hotdog = txtHotdog.Text * 20
        Vegies = txtVegies.Text * 20

        Coke = txtCoke.Text * 15
        Royal = txtRoyal.Text * 15
        Sprite = txtSprite.Text * 15


        txtTotal.Text = "P" & Format(Meatlovers11inches + Loaded11inches + Luncheon11inches + Three11inches + Meatlovers9inches + Loaded9inches + Luncheon9inches + Three9inches + Cheese + Meat + Hotdog + Vegies + Coke + Royal + Sprite, "0")
    End Sub

    Private Sub btnPrint_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnPrint.Click

        lstReceipt.Items.Add("Meatlovers Deluxe 11 inches : P" & Meatlovers11inches)
        lstReceipt.Items.Add("Loaded Hawaiian 11 inches: P" & Loaded11inches)
        lstReceipt.Items.Add("Luncheon Meat 11 inches: P" & Luncheon11inches)
        lstReceipt.Items.Add(" Three of a kind 11 inches: P" & Three11inches)
        lstReceipt.Items.Add("Meatlovers Deluxe 9 inches: P" & Meatlovers9inches)
        lstReceipt.Items.Add(" Loaded Hawaiian 9 inches: P" & Loaded9inches)
        lstReceipt.Items.Add("Luncheon Meat 9 inches: P" & Luncheon9inches)
        lstReceipt.Items.Add("Three of a kind 9 inches: P" & Three9inches)
        lstReceipt.Items.Add("Extra Cheese: P" & Cheese)
        lstReceipt.Items.Add("Extra Meat: P" & Meat)
        lstReceipt.Items.Add("Extra Hotdog: P" & Hotdog)
        lstReceipt.Items.Add("Extra Vegies: P" & Vegies)
        lstReceipt.Items.Add("Coke 12 oz.: P" & Coke)
        lstReceipt.Items.Add("Royal 12 oz.: P" & Royal)
        lstReceipt.Items.Add("Sprite 12 oz.: P" & Sprite)

    End Sub

    Private Sub btnExit_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnExit.Click
        Me.Close()
    End Sub

    Private Sub btnClear_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles btnClear.Click
        lstReceipt.Items.Clear()

        txtMeatlovers.Text = 0
        txtLoaded.Text = 0
        txtLuncheon.Text = 0
        txtThree.Text = 0

        txt2Meatlovers.Text = 0
        txt2Loaded.Text = 0
        txt2Luncheon.Text = 0
        txt2Three.Text = 0

        txtExtraSpice1.Text = 0
        txtMeat.Text = 0
        txtHotdog.Text = 0
        txtVegies.Text = 0

        txtCoke.Text = 0
        txtRoyal.Text = 0
        txtSprite.Text = 0

        txtTotal.Text = 0

    End Sub

    Private Sub lblTotal_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles lblTotal.Click

    End Sub

    Private Sub lblPizza_Click(sender As Object, e As EventArgs) Handles lblPizza.Click

    End Sub

    Private Sub gbDrinks_Enter(sender As Object, e As EventArgs) Handles gbDrinks.Enter

    End Sub

    Private Sub gb9Inches_Enter(sender As Object, e As EventArgs) Handles gbGulayset2.Enter

    End Sub

    Private Sub lstReceipt_SelectedIndexChanged(sender As Object, e As EventArgs) Handles lstReceipt.SelectedIndexChanged

    End Sub

    Private Sub gb11inches_Enter(sender As Object, e As EventArgs) Handles gb11inches.Enter

    End Sub

    Private Sub rbDineIn_CheckedChanged(sender As Object, e As EventArgs) Handles rbDineIn.CheckedChanged

    End Sub

    Private Sub frm_Load(sender As Object, e As EventArgs) Handles MyBase.Load

    End Sub

    Private Sub lblMealovers_Click(sender As Object, e As EventArgs) Handles lblGulay1.Click

    End Sub

    Private Sub gbAdd_Enter(sender As Object, e As EventArgs) Handles AddOn.Enter

    End Sub
End Class
