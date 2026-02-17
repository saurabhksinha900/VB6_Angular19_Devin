VERSION 1.0 CLASS
BEGIN
  MultiUse = -1  'True
  Persistable = 0  'NotPersistable
  DataBindingBehavior = 0  'vbNone
  DataSourceBehavior  = 0  'vbNone
  MTSTransactionMode  = 0  'NotAnMTSObject
END
Attribute VB_Name = "clsUser"
Attribute VB_GlobalNameSpace = False
Attribute VB_Creatable = True
Attribute VB_PredeclaredId = False
Attribute VB_Exposed = False
Option Explicit

Private m_UserID As String
Private m_Username As String
Private m_FullName As String
Private m_Role As String
Private m_IsAuthenticated As Boolean
Private m_LoginAttempts As Integer

Public Property Get UserID() As String
    UserID = m_UserID
End Property

Public Property Get Username() As String
    Username = m_Username
End Property

Public Property Get FullName() As String
    FullName = m_FullName
End Property

Public Property Get Role() As String
    Role = m_Role
End Property

Public Property Get IsAuthenticated() As Boolean
    IsAuthenticated = m_IsAuthenticated
End Property

Private Sub Class_Initialize()
    m_IsAuthenticated = False
    m_LoginAttempts = 0
End Sub

Public Function Authenticate(ByVal sUsername As String, ByVal sPassword As String) As Boolean
    Dim rs As ADODB.Recordset
    Dim sSQL As String

    m_LoginAttempts = m_LoginAttempts + 1

    If m_LoginAttempts > MAX_LOGIN_ATTEMPTS Then
        MsgBox "Maximum login attempts exceeded. Application will close.", vbCritical, APP_NAME
        End
    End If

    sSQL = "SELECT * FROM Users WHERE Username='" & modUtilities.SafeString(sUsername) & "' " & _
           "AND Password='" & modUtilities.SafeString(sPassword) & "'"

    Set rs = modDatabase.ExecuteQuery(sSQL)
    If rs Is Nothing Then
        Authenticate = False
        Exit Function
    End If

    If rs.EOF Then
        rs.Close
        Set rs = Nothing
        Authenticate = False
        Exit Function
    End If

    m_UserID = rs!UserID & ""
    m_Username = rs!Username & ""
    m_FullName = rs!FullName & ""
    m_Role = rs!Role & ""
    m_IsAuthenticated = True

    rs.Close
    Set rs = Nothing
    Authenticate = True
End Function

Public Sub Logout()
    m_UserID = ""
    m_Username = ""
    m_FullName = ""
    m_Role = ""
    m_IsAuthenticated = False
    m_LoginAttempts = 0
End Sub

Public Function HasPermission(ByVal sPermission As String) As Boolean
    Select Case UCase$(m_Role)
        Case "ADMIN"
            HasPermission = True
        Case "MANAGER"
            HasPermission = (UCase$(sPermission) <> "USER_ADMIN")
        Case "USER"
            HasPermission = (UCase$(sPermission) = "VIEW" Or UCase$(sPermission) = "EDIT")
        Case Else
            HasPermission = False
    End Select
End Function
