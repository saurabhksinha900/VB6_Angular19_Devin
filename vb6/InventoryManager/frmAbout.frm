VERSION 5.00
Begin VB.Form frmAbout
   BorderStyle     =   3  'Fixed Dialog
   Caption         =   "About Inventory Manager"
   ClientHeight    =   3600
   ClientLeft      =   45
   ClientTop       =   390
   ClientWidth     =   5400
   LinkTopic       =   "Form5"
   MaxButton       =   0   'False
   MinButton       =   0   'False
   ScaleHeight     =   3600
   ScaleWidth      =   5400
   ShowInTaskbar   =   0   'False
   StartUpPosition =   2  'CenterScreen
   Begin VB.CommandButton cmdOK
      Caption         =   "OK"
      Default         =   -1  'True
      Height          =   375
      Left            =   2040
      TabIndex        =   0
      Top             =   3000
      Width           =   1335
   End
   Begin VB.Label lblAppName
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
      Height          =   375
      Left            =   240
      TabIndex        =   1
      Top             =   480
      Width           =   4935
   End
   Begin VB.Label lblVersion
      Alignment       =   2  'Center
      Caption         =   "Version 1.0.0"
      Height          =   255
      Left            =   240
      TabIndex        =   2
      Top             =   960
      Width           =   4935
   End
   Begin VB.Label lblDescription
      Alignment       =   2  'Center
      Caption         =   "A VB6 desktop application for managing product inventory, stock levels, and generating reports. Built as a legacy baseline for modernization to Angular 19."
      Height          =   855
      Left            =   360
      TabIndex        =   3
      Top             =   1440
      Width           =   4695
      WordWrap        =   -1  'True
   End
   Begin VB.Label lblCopyright
      Alignment       =   2  'Center
      Caption         =   "Copyright (c) 2026 Inventory Solutions"
      Height          =   255
      Left            =   240
      TabIndex        =   4
      Top             =   2520
      Width           =   4935
   End
End
Attribute VB_Name = "frmAbout"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = False
Attribute VB_PredeclaredId = True
Attribute VB_Exposed = False
Option Explicit

Private Sub cmdOK_Click()
    Unload Me
End Sub
