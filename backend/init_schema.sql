-- Car Rental System - Professional Schema Initialization
USE CarRentalSystem;
GO

-- 1. tbSuppliers
CREATE TABLE tbSuppliers (
    supID INT IDENTITY(1,1) PRIMARY KEY,
    Supplier NVARCHAR(100) NOT NULL UNIQUE,
    SupAdd NVARCHAR(150) NOT NULL,
    SupCon VARCHAR(20) UNIQUE
);

-- 2. tbStaffs
CREATE TABLE tbStaffs (
    stID INT IDENTITY(1,1) PRIMARY KEY,
    FullName NVARCHAR(50) NOT NULL,
    Gen CHAR(1) NOT NULL,
    Dob DATE NOT NULL,
    Position VARCHAR(50) NOT NULL,
    Salary MONEY NOT NULL,
    StopWork BIT DEFAULT 0
);

-- 3. tbCustomers
CREATE TABLE tbCustomers (
    cusID INT IDENTITY(1,1) PRIMARY KEY,
    cusName NVARCHAR(100) NOT NULL,
    cusContact VARCHAR(20) UNIQUE
);

-- 4. tbProducts (Cars)
CREATE TABLE tbProducts (
    ProCode INT IDENTITY(1,1) PRIMARY KEY,
    ProName NVARCHAR(100) NOT NULL,
    Qty SMALLINT NOT NULL DEFAULT 0,
    UPIS MONEY NOT NULL, -- Unit price in stock
    SUP MONEY NOT NULL   -- Daily rental rate
);

-- 5. tbImports
CREATE TABLE tbImports (
    ImID INT IDENTITY(1,1) PRIMARY KEY,
    ImpDate DATE NOT NULL DEFAULT GETDATE(),
    stID INT NOT NULL,
    supID INT NOT NULL,
    Total MONEY NOT NULL,
    CONSTRAINT FK_Imports_Staff FOREIGN KEY (stID) REFERENCES tbStaffs(stID),
    CONSTRAINT FK_Imports_Supplier FOREIGN KEY (supID) REFERENCES tbSuppliers(supID)
);

-- 6. tbImportDetail
CREATE TABLE tbImportDetail (
    ImID INT NOT NULL,
    ProCode INT NOT NULL,
    Qty SMALLINT NOT NULL,
    Price MONEY NOT NULL,
    Amount MONEY NOT NULL,
    PRIMARY KEY (ImID, ProCode),
    CONSTRAINT FK_ImportDetail_Import FOREIGN KEY (ImID) REFERENCES tbImports(ImID),
    CONSTRAINT FK_ImportDetail_Product FOREIGN KEY (ProCode) REFERENCES tbProducts(ProCode)
);

-- 7. tbOrders (Rentals)
CREATE TABLE tbOrders (
    OrID INT IDENTITY(1,1) PRIMARY KEY,
    OrdDate SMALLDATETIME NOT NULL DEFAULT GETDATE(),
    stID INT NOT NULL,
    cusID INT NOT NULL,
    Total MONEY NOT NULL,
    CONSTRAINT FK_Orders_Staff FOREIGN KEY (stID) REFERENCES tbStaffs(stID),
    CONSTRAINT FK_Orders_Customer FOREIGN KEY (cusID) REFERENCES tbCustomers(cusID)
);

-- 8. tbOrderDetail
CREATE TABLE tbOrderDetail (
    OrID INT NOT NULL,
    ProCode INT NOT NULL,
    Qty SMALLINT NOT NULL, -- Rental days
    Price MONEY NOT NULL,
    Amount MONEY NOT NULL,
    PRIMARY KEY (OrID, ProCode),
    CONSTRAINT FK_OrderDetail_Order FOREIGN KEY (OrID) REFERENCES tbOrders(OrID),
    CONSTRAINT FK_OrderDetail_Product FOREIGN KEY (ProCode) REFERENCES tbProducts(ProCode)
);

-- 9. tbPayments
CREATE TABLE tbPayments (
    PayCode INT IDENTITY(1,1) PRIMARY KEY,
    PayDate SMALLDATETIME NOT NULL DEFAULT GETDATE(),
    stID INT NOT NULL,
    OrID INT NOT NULL,
    Amount MONEY NOT NULL,
    CONSTRAINT FK_Payments_Staff FOREIGN KEY (stID) REFERENCES tbStaffs(stID),
    CONSTRAINT FK_Payments_Order FOREIGN KEY (OrID) REFERENCES tbOrders(OrID)
);

-- 10. tbAuditLogs (System Addition)
CREATE TABLE tbAuditLogs (
    LogID INT IDENTITY(1,1) PRIMARY KEY,
    TableName VARCHAR(50) NOT NULL,
    RecordID INT NOT NULL,
    Action VARCHAR(10) NOT NULL, -- INSERT, UPDATE, DELETE
    OldData NVARCHAR(MAX),
    NewData NVARCHAR(MAX),
    ChangedBy VARCHAR(50),
    ChangedDate DATETIME DEFAULT GETDATE()
);
GO
