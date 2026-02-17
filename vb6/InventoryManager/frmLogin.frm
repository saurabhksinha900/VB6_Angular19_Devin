VERSION 5.00
Begin VB.Form frmLogin
   BorderStyle     =   3  'Fixed Dialog
   Caption         =   "Inventory Manager - Login"
   ClientHeight    =   3600
   ClientLeft      =   45
   ClientTop       =   390
   ClientWidth     =   4800
   LinkTopic       =   "Form1"
   MaxButton       =   0   'False
   MinButton       =   0   'False
   ScaleHeight     =   3600
   ScaleWidth      =   4800
   ShowInTaskbar   =   0   'False
   StartUpPosition =   2  'CenterScreen
   Begin VB.CommandButton cmdLogin
      Caption         =   "&Login"
      Height          =   375
      Left            =   1680
      TabIndex        =   4
      Top             =   2880
      Width           =   1455
   End
   Begin VB.CommandButton cmdCancel
      Cancel          =   -1  'True
      Caption         =   "&Cancel"
      Height          =   375
      Left            =   3240
      TabIndex        =   5
      Top             =   2880
      Width           =   1455
   End
   Begin VB.TextBox txtPassword
      Height          =   375
      IMEMode         =   3  'DISABLE
      Left            =   1680
      PasswordChar    =   "*"
      TabIndex        =   3
      Top             =   2160
      Width           =   3015
   End
   Begin VB.TextBox txtUsername
      Height          =   375
      Left            =   1680
      TabIndex        =   1
      Top             =   1440
      Width           =   3015
   End
   Begin VB.Label lblPassword
      Caption         =   "Password:"
      Height          =   255
      Left            =   240
      TabIndex        =   2
      Top             =   2220
      Width           =   1215
   End
   Begin VB.Label lblUsername
      Caption         =   "Username:"
      Height          =   255
      Left            =   240
      TabIndex        =   0
      Top             =   1500
      Width           =   1215
   End
   Begin VB.Label lblTitle
      Alignment       =   2  'Center
      Caption         =   "Inventory Management System"
      BeginProperty Font
         Name            =   "MS Sans Serif"
         Size            =   13.5
         Charset         =   0
         Weight          =   700
         Underline       =   0   'False
         Italic          =   0   'False
         Strikethrough   =   0   'False
      EndProperty
      Height          =   615
      Left            =   240
      TabIndex        =   6
      Top             =   360
      Width           =   4335
   End
End
Attribute VB_Name = "frmLogin"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = False
Attribute VB_PredeclaredId = True
Attribute VB_Exposed = False
Option Explicit

Private m_User As clsUser

Private Sub Form_Load()
    Set m_User = New clsUser
    txtUsername.Text = ""
    txtPassword.Text = ""
    txtUsername.SetFocus
End Sub

Private Sub cmdLogin_Click()
    If Len(Trim$(txtUsername.Text)) = 0 Then
        MsgBox "Please enter a username.", vbExclamation, "Login"
        txtUsername.SetFocus
        Exit Sub
    End If
    If Len(Trim$(txtPassword.Text)) = 0 Then
        MsgBox "Please enter a password.", vbExclamation, "Login"
        txtPassword.SetFocus
        Exit Sub
    End If

    If m_User.Authenticate(txtUsername.Text, txtPassword.Text) Then
        Me.Hide
        frmDashboard.Show
    Else
        MsgBox "Invalid username or password.", vbCritical, "Login Failed"
        txtPassword.Text = ""
        txtPassword.SetFocus
    End If
End Sub

Private Sub cmdCancel_Click()
    Unload Me
End Sub

Private Sub Form_Unload(Cancel As Integer)
    Set m_User = Nothing
End Sub
