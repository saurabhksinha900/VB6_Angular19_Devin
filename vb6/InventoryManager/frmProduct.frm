VERSION 5.00
Begin VB.Form frmProduct
   Caption         =   "Product Management"
   ClientHeight    =   6600
   ClientLeft      =   60
   ClientTop       =   450
   ClientWidth     =   9600
   LinkTopic       =   "Form3"
   ScaleHeight     =   6600
   ScaleWidth      =   9600
   StartUpPosition =   2  'CenterScreen
   Begin VB.CommandButton cmdDelete
      Caption         =   "&Delete"
      Height          =   495
      Left            =   7440
      TabIndex        =   11
      Top             =   5880
      Width           =   1935
   End
   Begin VB.CommandButton cmdSave
      Caption         =   "&Save"
      Height          =   495
      Left            =   5280
      TabIndex        =   10
      Top             =   5880
      Width           =   1935
   End
   Begin VB.CommandButton cmdNew
      Caption         =   "&New"
      Height          =   495
      Left            =   3120
      TabIndex        =   9
      Top             =   5880
      Width           =   1935
   End
   Begin VB.CommandButton cmdClose
      Cancel          =   -1  'True
      Caption         =   "&Close"
      Height          =   495
      Left            =   960
      TabIndex        =   8
      Top             =   5880
      Width           =   1935
   End
   Begin VB.TextBox txtUnitPrice
      Height          =   375
      Left            =   2160
      TabIndex        =   7
      Top             =   4920
      Width           =   3015
   End
   Begin VB.TextBox txtReorderLevel
      Height          =   375
      Left            =   2160
      TabIndex        =   6
      Top             =   4320
      Width           =   3015
   End
   Begin VB.TextBox txtQuantity
      Height          =   375
      Left            =   2160
      TabIndex        =   5
      Top             =   3720
      Width           =   3015
   End
   Begin VB.ComboBox cboCategory
      Height          =   315
      Left            =   2160
      Style           =   2  'Dropdown List
      TabIndex        =   4
      Top             =   3120
      Width           =   3015
   End
   Begin VB.TextBox txtDescription
      Height          =   375
      Left            =   2160
      TabIndex        =   3
      Top             =   2520
      Width           =   7215
   End
   Begin VB.TextBox txtProductName
      Height          =   375
      Left            =   2160
      TabIndex        =   2
      Top             =   1920
      Width           =   3015
   End
   Begin VB.TextBox txtProductID
      Enabled         =   0   'False
      Height          =   375
      Left            =   2160
      TabIndex        =   1
      Top             =   1320
      Width           =   3015
   End
   Begin VB.Label lblTitle
      Alignment       =   2  'Center
      Caption         =   "Product CRUD"
      BeginProperty Font
         Name            =   "MS Sans Serif"
         Size            =   12
         Charset         =   0
         Weight          =   700
         Underline       =   0   'False
         Italic          =   0   'False
         Strikethrough   =   0   'False
      EndProperty
      Height          =   375
      Left            =   240
      TabIndex        =   12
      Top             =   480
      Width           =   9135
   End
   Begin VB.Label lblProductID
      Caption         =   "Product ID:"
      Height          =   255
      Left            =   240
      TabIndex        =   13
      Top             =   1380
      Width           =   1695
   End
   Begin VB.Label lblProductName
      Caption         =   "Product Name:"
      Height          =   255
      Left            =   240
      TabIndex        =   14
      Top             =   1980
      Width           =   1695
   End
   Begin VB.Label lblDescription
      Caption         =   "Description:"
      Height          =   255
      Left            =   240
      TabIndex        =   15
      Top             =   2580
      Width           =   1695
   End
   Begin VB.Label lblCategory
      Caption         =   "Category:"
      Height          =   255
      Left            =   240
      TabIndex        =   16
      Top             =   3180
      Width           =   1695
   End
   Begin VB.Label lblQuantity
      Caption         =   "Qty On Hand:"
      Height          =   255
      Left            =   240
      TabIndex        =   17
      Top             =   3780
      Width           =   1695
   End
   Begin VB.Label lblReorderLevel
      Caption         =   "Reorder Level:"
      Height          =   255
      Left            =   240
      TabIndex        =   18
      Top             =   4380
      Width           =   1695
   End
   Begin VB.Label lblUnitPrice
      Caption         =   "Unit Price ($):"
      Height          =   255
      Left            =   240
      TabIndex        =   19
      Top             =   4980
      Width           =   1695
   End
End
Attribute VB_Name = "frmProduct"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = False
Attribute VB_PredeclaredId = True
Attribute VB_Exposed = False
Option Explicit

Private m_Product As clsProduct
Private m_IsNewRecord As Boolean

Private Sub Form_Load()
    Set m_Product = New clsProduct
    LoadCategories
    ClearForm
End Sub

Private Sub LoadCategories()
    With cboCategory
        .AddItem "Electronics"
        .AddItem "Office Supplies"
        .AddItem "Furniture"
        .AddItem "Raw Materials"
        .AddItem "Finished Goods"
        .AddItem "Other"
    End With
End Sub

Private Sub ClearForm()
    txtProductID.Text = ""
    txtProductName.Text = ""
    txtDescription.Text = ""
    cboCategory.ListIndex = -1
    txtQuantity.Text = "0"
    txtReorderLevel.Text = "0"
    txtUnitPrice.Text = "0.00"
    m_IsNewRecord = True
End Sub

Private Sub cmdNew_Click()
    ClearForm
    txtProductName.SetFocus
End Sub

Private Sub cmdSave_Click()
    If Not ValidateForm Then Exit Sub

    With m_Product
        .ProductName = txtProductName.Text
        .Description = txtDescription.Text
        .Category = cboCategory.Text
        .QuantityOnHand = CLng(txtQuantity.Text)
        .ReorderLevel = CLng(txtReorderLevel.Text)
        .UnitPrice = CCur(txtUnitPrice.Text)
    End With

    If m_IsNewRecord Then
        If m_Product.Insert Then
            MsgBox "Product added.", vbInformation, "Success"
            ClearForm
        Else
            MsgBox "Failed to add product.", vbCritical, "Error"
        End If
    Else
        If m_Product.Update Then
            MsgBox "Product updated.", vbInformation, "Success"
        Else
            MsgBox "Failed to update product.", vbCritical, "Error"
        End If
    End If
End Sub

Private Sub cmdDelete_Click()
    If m_IsNewRecord Then Exit Sub
    If MsgBox("Delete this product?", vbQuestion + vbYesNo, "Confirm") = vbYes Then
        If m_Product.Delete Then
            MsgBox "Product deleted.", vbInformation, "Success"
            ClearForm
        Else
            MsgBox "Failed to delete product.", vbCritical, "Error"
        End If
    End If
End Sub

Private Sub cmdClose_Click()
    Unload Me
End Sub

Private Function ValidateForm() As Boolean
    ValidateForm = False
    If Len(Trim$(txtProductName.Text)) = 0 Then
        MsgBox "Product name is required.", vbExclamation, "Validation"
        txtProductName.SetFocus
        Exit Function
    End If
    If cboCategory.ListIndex = -1 Then
        MsgBox "Please select a category.", vbExclamation, "Validation"
        cboCategory.SetFocus
        Exit Function
    End If
    If Not IsNumeric(txtQuantity.Text) Then
        MsgBox "Quantity must be numeric.", vbExclamation, "Validation"
        txtQuantity.SetFocus
        Exit Function
    End If
    If Not IsNumeric(txtUnitPrice.Text) Then
        MsgBox "Unit price must be numeric.", vbExclamation, "Validation"
        txtUnitPrice.SetFocus
        Exit Function
    End If
    ValidateForm = True
End Function

Private Sub Form_Unload(Cancel As Integer)
    Set m_Product = Nothing
End Sub
