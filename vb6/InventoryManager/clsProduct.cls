VERSION 1.0 CLASS
BEGIN
  MultiUse = -1  'True
  Persistable = 0  'NotPersistable
  DataBindingBehavior = 0  'vbNone
  DataSourceBehavior  = 0  'vbNone
  MTSTransactionMode  = 0  'NotAnMTSObject
END
Attribute VB_Name = "clsProduct"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = True
Attribute VB_PredeclaredId = False
Attribute VB_Exposed = False
Option Explicit

Private m_ProductID As String
Private m_ProductName As String
Private m_Description As String
Private m_Category As String
Private m_QuantityOnHand As Long
Private m_ReorderLevel As Long
Private m_UnitPrice As Currency

Public Property Get ProductID() As String
    ProductID = m_ProductID
End Property
Public Property Let ProductID(ByVal vValue As String)
    m_ProductID = vValue
End Property

Public Property Get ProductName() As String
    ProductName = m_ProductName
End Property
Public Property Let ProductName(ByVal vValue As String)
    m_ProductName = vValue
End Property

Public Property Get Description() As String
    Description = m_Description
End Property
Public Property Let Description(ByVal vValue As String)
    m_Description = vValue
End Property

Public Property Get Category() As String
    Category = m_Category
End Property
Public Property Let Category(ByVal vValue As String)
    m_Category = vValue
End Property

Public Property Get QuantityOnHand() As Long
    QuantityOnHand = m_QuantityOnHand
End Property
Public Property Let QuantityOnHand(ByVal vValue As Long)
    m_QuantityOnHand = vValue
End Property

Public Property Get ReorderLevel() As Long
    ReorderLevel = m_ReorderLevel
End Property
Public Property Let ReorderLevel(ByVal vValue As Long)
    m_ReorderLevel = vValue
End Property

Public Property Get UnitPrice() As Currency
    UnitPrice = m_UnitPrice
End Property
Public Property Let UnitPrice(ByVal vValue As Currency)
    m_UnitPrice = vValue
End Property

Public Property Get StockStatus() As String
    StockStatus = modUtilities.GetStockStatus(m_QuantityOnHand, m_ReorderLevel)
End Property

Public Property Get TotalValue() As Currency
    TotalValue = m_QuantityOnHand * m_UnitPrice
End Property

Public Function Insert() As Boolean
    Dim sSQL As String
    m_ProductID = modUtilities.GenerateID
    sSQL = "INSERT INTO Products (ProductID, ProductName, Description, Category, " & _
           "QuantityOnHand, ReorderLevel, UnitPrice) VALUES (" & _
           "'" & modUtilities.SafeString(m_ProductID) & "', " & _
           "'" & modUtilities.SafeString(m_ProductName) & "', " & _
           "'" & modUtilities.SafeString(m_Description) & "', " & _
           "'" & modUtilities.SafeString(m_Category) & "', " & _
           m_QuantityOnHand & ", " & m_ReorderLevel & ", " & m_UnitPrice & ")"
    Insert = modDatabase.ExecuteNonQuery(sSQL)
End Function

Public Function Update() As Boolean
    Dim sSQL As String
    sSQL = "UPDATE Products SET " & _
           "ProductName='" & modUtilities.SafeString(m_ProductName) & "', " & _
           "Description='" & modUtilities.SafeString(m_Description) & "', " & _
           "Category='" & modUtilities.SafeString(m_Category) & "', " & _
           "QuantityOnHand=" & m_QuantityOnHand & ", " & _
           "ReorderLevel=" & m_ReorderLevel & ", " & _
           "UnitPrice=" & m_UnitPrice & " " & _
           "WHERE ProductID='" & modUtilities.SafeString(m_ProductID) & "'"
    Update = modDatabase.ExecuteNonQuery(sSQL)
End Function

Public Function Delete() As Boolean
    Dim sSQL As String
    sSQL = "DELETE FROM Products WHERE ProductID='" & modUtilities.SafeString(m_ProductID) & "'"
    Delete = modDatabase.ExecuteNonQuery(sSQL)
End Function

Public Function LoadByID(ByVal sID As String) As Boolean
    Dim rs As ADODB.Recordset
    Set rs = modDatabase.ExecuteQuery("SELECT * FROM Products WHERE ProductID='" & modUtilities.SafeString(sID) & "'")
    If rs Is Nothing Then
        LoadByID = False
        Exit Function
    End If
    If rs.EOF Then
        rs.Close
        Set rs = Nothing
        LoadByID = False
        Exit Function
    End If
    m_ProductID = rs!ProductID & ""
    m_ProductName = rs!ProductName & ""
    m_Description = rs!Description & ""
    m_Category = rs!Category & ""
    m_QuantityOnHand = rs!QuantityOnHand
    m_ReorderLevel = rs!ReorderLevel
    m_UnitPrice = rs!UnitPrice
    rs.Close
    Set rs = Nothing
    LoadByID = True
End Function
