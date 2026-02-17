Attribute VB_Name = "modDatabase"
Option Explicit

Private m_Connection As ADODB.Connection

Public Function GetConnection() As ADODB.Connection
    If m_Connection Is Nothing Then
        Set m_Connection = New ADODB.Connection
    End If
    If m_Connection.State = adStateClosed Then
        m_Connection.Provider = DB_PROVIDER
        m_Connection.ConnectionString = "Data Source=" & App.Path & "\" & DB_NAME
        m_Connection.Open
    End If
    Set GetConnection = m_Connection
End Function

Public Sub CloseConnection()
    If Not m_Connection Is Nothing Then
        If m_Connection.State = adStateOpen Then
            m_Connection.Close
        End If
        Set m_Connection = Nothing
    End If
End Sub

Public Function ExecuteQuery(ByVal sSQL As String) As ADODB.Recordset
    Dim rs As New ADODB.Recordset
    On Error GoTo ErrHandler
    rs.Open sSQL, GetConnection, adOpenStatic, adLockReadOnly
    Set ExecuteQuery = rs
    Exit Function
ErrHandler:
    Set ExecuteQuery = Nothing
    LogError "ExecuteQuery", Err.Description
End Function

Public Function ExecuteNonQuery(ByVal sSQL As String) As Boolean
    On Error GoTo ErrHandler
    GetConnection.Execute sSQL
    ExecuteNonQuery = True
    Exit Function
ErrHandler:
    ExecuteNonQuery = False
    LogError "ExecuteNonQuery", Err.Description
End Function

Public Function ExecuteScalar(ByVal sSQL As String) As Variant
    Dim rs As ADODB.Recordset
    On Error GoTo ErrHandler
    Set rs = ExecuteQuery(sSQL)
    If Not rs Is Nothing Then
        If Not rs.EOF Then
            ExecuteScalar = rs.Fields(0).Value
        End If
        rs.Close
        Set rs = Nothing
    End If
    Exit Function
ErrHandler:
    ExecuteScalar = Null
    LogError "ExecuteScalar", Err.Description
End Function

Private Sub LogError(ByVal sSource As String, ByVal sMessage As String)
    Dim iFile As Integer
    iFile = FreeFile
    Open App.Path & "\error.log" For Append As #iFile
    Print #iFile, Now & " | " & sSource & " | " & sMessage
    Close #iFile
End Sub
