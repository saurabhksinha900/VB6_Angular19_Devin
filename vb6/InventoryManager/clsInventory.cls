VERSION 1.0 CLASS
BEGIN
  MultiUse = -1  'True
  Persistable = 0  'NotPersistable
  DataBindingBehavior = 0  'vbNone
  DataSourceBehavior  = 0  'vbNone
  MTSTransactionMode  = 0  'NotAnMTSObject
END
Attribute VB_Name = "clsInventory"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = True
Attribute VB_PredeclaredId = False
Attribute VB_Exposed = False
Option Explicit

Private m_Products As Collection
Private m_Count As Long

Public Property Get Count() As Long
    Count = m_Count
End Property

Public Property Get Products() As Collection
    Set Products = m_Products
End Property

Private Sub Class_Initialize()
    Set m_Products = New Collection
    m_Count = 0
End Sub

Private Sub Class_Terminate()
    Set m_Products = Nothing
End Sub

Public Sub LoadAll()
    Dim rs As ADODB.Recordset
    Dim oProduct As clsProduct

    Set m_Products = New Collection
    m_Count = 0

    Set rs = modDatabase.ExecuteQuery("SELECT * FROM Products ORDER BY ProductName")
    If rs Is Nothing Then Exit Sub

    Do While Not rs.EOF
        Set oProduct = New clsProduct
        oProduct.ProductID = rs!ProductID & ""
        oProduct.ProductName = rs!ProductName & ""
        oProduct.Description = rs!Description & ""
        oProduct.Category = rs!Category & ""
        oProduct.QuantityOnHand = rs!QuantityOnHand
        oProduct.ReorderLevel = rs!ReorderLevel
        oProduct.UnitPrice = rs!UnitPrice
        m_Products.Add oProduct, oProduct.ProductID
        m_Count = m_Count + 1
        rs.MoveNext
    Loop

    rs.Close
    Set rs = Nothing
End Sub

Public Function GetLowStockProducts() As Collection
    Dim col As New Collection
    Dim oProduct As clsProduct
    Dim i As Long

    For i = 1 To m_Products.Count
        Set oProduct = m_Products(i)
        If oProduct.QuantityOnHand <= oProduct.ReorderLevel Then
            col.Add oProduct
        End If
    Next i

    Set GetLowStockProducts = col
End Function

Public Function GetTotalValuation() As Currency
    Dim dTotal As Currency
    Dim oProduct As clsProduct
    Dim i As Long

    dTotal = 0
    For i = 1 To m_Products.Count
        Set oProduct = m_Products(i)
        dTotal = dTotal + oProduct.TotalValue
    Next i

    GetTotalValuation = dTotal
End Function

Public Function GetCategorySummary() As Collection
    Dim col As New Collection
    Dim oProduct As clsProduct
    Dim i As Long

    For i = 1 To m_Products.Count
        Set oProduct = m_Products(i)
    Next i

    Set GetCategorySummary = col
End Function
