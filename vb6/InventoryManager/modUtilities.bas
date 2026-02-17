Attribute VB_Name = "modUtilities"
Option Explicit

Public Function FormatCurrency2(ByVal dValue As Currency) As String
    FormatCurrency2 = Format$(dValue, "$#,##0.00")
End Function

Public Function SafeString(ByVal sInput As String) As String
    SafeString = Replace(sInput, "'", "''")
End Function

Public Function GetStockStatus(ByVal lQty As Long, ByVal lReorder As Long) As String
    If lQty = 0 Then
        GetStockStatus = STATUS_OUT_OF_STOCK
    ElseIf lQty <= lReorder Then
        GetStockStatus = STATUS_LOW_STOCK
    Else
        GetStockStatus = STATUS_IN_STOCK
    End If
End Function

Public Function ExportListViewToCSV(ByRef lvw As MSComctlLib.ListView, ByVal sPrefix As String) As String
    Dim sFile As String
    Dim iFile As Integer
    Dim li As MSComctlLib.ListItem
    Dim i As Integer
    Dim sLine As String

    sFile = App.Path & "\" & sPrefix & "_" & Format$(Now, "yyyymmdd_hhnnss") & CSV_EXTENSION

    iFile = FreeFile
    Open sFile For Output As #iFile

    sLine = ""
    For i = 1 To lvw.ColumnHeaders.Count
        If i > 1 Then sLine = sLine & CSV_DELIMITER
        sLine = sLine & lvw.ColumnHeaders(i).Text
    Next i
    Print #iFile, sLine

    For Each li In lvw.ListItems
        sLine = li.Text
        For i = 1 To li.ListSubItems.Count
            sLine = sLine & CSV_DELIMITER & li.ListSubItems(i).Text
        Next i
        Print #iFile, sLine
    Next li

    Close #iFile
    ExportListViewToCSV = sFile
End Function

Public Function GenerateID() As String
    Randomize
    GenerateID = "P" & Format$(Int(Rnd * 99999) + 10000, "00000")
End Function

Public Function IsValidNumber(ByVal sValue As String) As Boolean
    IsValidNumber = IsNumeric(sValue) And Val(sValue) >= 0
End Function
