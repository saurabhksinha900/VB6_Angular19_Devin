VERSION 5.00
Object = "{831FDD16-0C5C-11D2-A9FC-0000F8754DA1}#2.2#0"; "MSCOMCTL.OCX"
Begin VB.Form frmReports
   Caption         =   "Inventory Reports"
   ClientHeight    =   6600
   ClientLeft      =   60
   ClientTop       =   450
   ClientWidth     =   9600
   LinkTopic       =   "Form4"
   ScaleHeight     =   6600
   ScaleWidth      =   9600
   StartUpPosition =   2  'CenterScreen
   Begin VB.CommandButton cmdClose
      Cancel          =   -1  'True
      Caption         =   "&Close"
      Height          =   495
      Left            =   7440
      TabIndex        =   4
      Top             =   5880
      Width           =   1935
   End
   Begin VB.CommandButton cmdExport
      Caption         =   "&Export CSV"
      Height          =   495
      Left            =   5280
      TabIndex        =   3
      Top             =   5880
      Width           =   1935
   End
   Begin VB.CommandButton cmdGenerate
      Caption         =   "&Generate"
      Height          =   495
      Left            =   3120
      TabIndex        =   2
      Top             =   5880
      Width           =   1935
   End
   Begin VB.ComboBox cboReportType
      Height          =   315
      Left            =   2160
      Style           =   2  'Dropdown List
      TabIndex        =   1
      Top             =   1080
      Width           =   3015
   End
   Begin MSComctlLib.ListView lvwReport
      Height          =   4095
      Left            =   240
      TabIndex        =   5
      Top             =   1680
      Width           =   9135
      _ExtentX        =   16113
      _ExtentY        =   7223
      View            =   3
      LabelEdit       =   1
      LabelWrap       =   -1  'True
      HideSelection   =   -1  'True
      FullRowSelect   =   -1  'True
      GridLines       =   -1  'True
      _Version        =   393217
   End
   Begin VB.Label lblTitle
      Alignment       =   2  'Center
      Caption         =   "Inventory Reports"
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
      TabIndex        =   0
      Top             =   360
      Width           =   9135
   End
   Begin VB.Label lblReportType
      Caption         =   "Report Type:"
      Height          =   255
      Left            =   240
      TabIndex        =   6
      Top             =   1140
      Width           =   1695
   End
End
Attribute VB_Name = "frmReports"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = False
Attribute VB_PredeclaredId = True
Attribute VB_Exposed = False
Option Explicit

Private m_Inventory As clsInventory

Private Sub Form_Load()
    Set m_Inventory = New clsInventory
    LoadReportTypes
End Sub

Private Sub LoadReportTypes()
    With cboReportType
        .AddItem "Stock Summary"
        .AddItem "Low Stock Alert"
        .AddItem "Inventory Valuation"
        .AddItem "Category Breakdown"
        .ListIndex = 0
    End With
End Sub

Private Sub cmdGenerate_Click()
    lvwReport.ListItems.Clear
    lvwReport.ColumnHeaders.Clear

    Select Case cboReportType.ListIndex
        Case 0: GenerateStockSummary
        Case 1: GenerateLowStockAlert
        Case 2: GenerateValuation
        Case 3: GenerateCategoryBreakdown
    End Select
End Sub

Private Sub GenerateStockSummary()
    With lvwReport
        .ColumnHeaders.Add , , "Product", 3000
        .ColumnHeaders.Add , , "Category", 2000
        .ColumnHeaders.Add , , "Qty", 1500
        .ColumnHeaders.Add , , "Status", 2000
    End With
End Sub

Private Sub GenerateLowStockAlert()
    With lvwReport
        .ColumnHeaders.Add , , "Product", 3000
        .ColumnHeaders.Add , , "Qty On Hand", 1500
        .ColumnHeaders.Add , , "Reorder Level", 1500
        .ColumnHeaders.Add , , "Deficit", 1500
    End With
End Sub

Private Sub GenerateValuation()
    With lvwReport
        .ColumnHeaders.Add , , "Product", 3000
        .ColumnHeaders.Add , , "Qty", 1500
        .ColumnHeaders.Add , , "Unit Price", 1500
        .ColumnHeaders.Add , , "Total Value", 1500
    End With
End Sub

Private Sub GenerateCategoryBreakdown()
    With lvwReport
        .ColumnHeaders.Add , , "Category", 3000
        .ColumnHeaders.Add , , "Product Count", 1500
        .ColumnHeaders.Add , , "Total Qty", 1500
        .ColumnHeaders.Add , , "Total Value", 1500
    End With
End Sub

Private Sub cmdExport_Click()
    Dim sFile As String
    sFile = modUtilities.ExportListViewToCSV(lvwReport, "InventoryReport")
    If Len(sFile) > 0 Then
        MsgBox "Report exported to: " & sFile, vbInformation, "Export"
    End If
End Sub

Private Sub cmdClose_Click()
    Unload Me
End Sub

Private Sub Form_Unload(Cancel As Integer)
    Set m_Inventory = Nothing
End Sub
