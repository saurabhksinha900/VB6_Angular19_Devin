Attribute VB_Name = "modConstants"
Option Explicit

Public Const APP_NAME As String = "Inventory Management System"
Public Const APP_VERSION As String = "1.0.0"
Public Const APP_COPYRIGHT As String = "Copyright (c) 2026 Inventory Solutions"

Public Const DB_NAME As String = "InventoryDB.mdb"
Public Const DB_PROVIDER As String = "Microsoft.Jet.OLEDB.4.0"

Public Const MAX_LOGIN_ATTEMPTS As Integer = 3
Public Const SESSION_TIMEOUT_MIN As Integer = 30

Public Const CAT_ELECTRONICS As String = "Electronics"
Public Const CAT_OFFICE As String = "Office Supplies"
Public Const CAT_FURNITURE As String = "Furniture"
Public Const CAT_RAW_MATERIALS As String = "Raw Materials"
Public Const CAT_FINISHED_GOODS As String = "Finished Goods"
Public Const CAT_OTHER As String = "Other"

Public Const STATUS_IN_STOCK As String = "In Stock"
Public Const STATUS_LOW_STOCK As String = "Low Stock"
Public Const STATUS_OUT_OF_STOCK As String = "Out of Stock"

Public Const RPT_STOCK_SUMMARY As Integer = 0
Public Const RPT_LOW_STOCK As Integer = 1
Public Const RPT_VALUATION As Integer = 2
Public Const RPT_CATEGORY As Integer = 3

Public Const CSV_DELIMITER As String = ","
Public Const CSV_EXTENSION As String = ".csv"
