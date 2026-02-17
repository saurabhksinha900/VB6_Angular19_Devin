VERSION 5.00
Object = "{831FDD16-0C5C-11D2-A9FC-0000F8754DA1}#2.2#0"; "MSCOMCTL.OCX"
Begin VB.Form frmDashboard
   Caption         =   "Inventory Manager - Dashboard"
   ClientHeight    =   7200
   ClientLeft      =   60
   ClientTop       =   450
   ClientWidth     =   10800
   LinkTopic       =   "Form2"
   ScaleHeight     =   7200
   ScaleWidth      =   10800
   StartUpPosition =   2  'CenterScreen
   WindowState     =   2  'Maximized
   Begin VB.CommandButton cmdAbout
      Caption         =   "&About"
      Height          =   495
      Left            =   8640
      TabIndex        =   4
      Top             =   360
      Width           =   1935
   End
   Begin VB.CommandButton cmdReports
      Caption         =   "&Reports"
      Height          =   495
      Left            =   6480
      TabIndex        =   3
      Top             =   360
      Width           =   1935
   End
   Begin VB.CommandButton cmdProducts
      Caption         =   "&Products"
      Height          =   495
      Left            =   4320
      TabIndex        =   2
      Top             =   360
      Width           =   1935
   End
   Begin VB.CommandButton cmdLogout
      Caption         =   "&Logout"
      Height          =   495
      Left            =   240
      TabIndex        =   1
      Top             =   360
      Width           =   1935
   End
   Begin MSComctlLib.ListView lvwSummary
      Height          =   5175
      Left            =   240
      TabIndex        =   5
      Top             =   1200
      Width           =   10335
      _ExtentX        =   18230
      _ExtentY        =   9128
      View            =   3
      LabelEdit       =   1
      LabelWrap       =   -1  'True
      HideSelection   =   -1  'True
      FullRowSelect   =   -1  'True
      GridLines       =   -1  'True
      _Version        =   393217
   End
   Begin VB.Label lblStatus
      Caption         =   "Ready"
      Height          =   255
      Left            =   240
      TabIndex        =   0
      Top             =   6600
      Width           =   10335
   End
End
Attribute VB_Name = "frmDashboard"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = False
Attribute VB_PredeclaredId = True
Attribute VB_Exposed = False
Option Explicit

Private m_Inventory As clsInventory

Private Sub Form_Load()
    Set m_Inventory = New clsInventory
    InitializeListView
    LoadDashboardData
    lblStatus.Caption = "Dashboard loaded at " & Now
End Sub

Private Sub InitializeListView()
    With lvwSummary
        .ColumnHeaders.Add , , "Product ID", 1200
        .ColumnHeaders.Add , , "Name", 2400
        .ColumnHeaders.Add , , "Category", 1800
        .ColumnHeaders.Add , , "Qty On Hand", 1200
        .ColumnHeaders.Add , , "Reorder Level", 1200
        .ColumnHeaders.Add , , "Unit Price", 1200
        .ColumnHeaders.Add , , "Status", 1200
    End With
End Sub

Private Sub LoadDashboardData()
    m_Inventory.LoadAll
    lblStatus.Caption = "Total products: " & m_Inventory.Count
End Sub

Private Sub cmdProducts_Click()
    frmProduct.Show vbModal
    LoadDashboardData
End Sub

Private Sub cmdReports_Click()
    frmReports.Show vbModal
End Sub

Private Sub cmdAbout_Click()
    frmAbout.Show vbModal
End Sub

Private Sub cmdLogout_Click()
    Unload Me
    frmLogin.Show
End Sub

Private Sub Form_Unload(Cancel As Integer)
    Set m_Inventory = Nothing
End Sub
