-- =============================================
-- Restaurant Order Management System
-- MySQL Database Creation Script
-- =============================================

CREATE DATABASE IF NOT EXISTS RestaurantDB;
USE RestaurantDB;

-- Customers Table
CREATE TABLE Customers (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Phone VARCHAR(20) NOT NULL,
    Address VARCHAR(255) NOT NULL,
    Password VARCHAR(255) NOT NULL,
    CreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Admins Table
CREATE TABLE Admins (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Role VARCHAR(50) NOT NULL DEFAULT 'Admin',
    CreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Categories Table
CREATE TABLE Categories (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Description VARCHAR(255)
);

-- MenuItems Table
CREATE TABLE MenuItems (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    CategoryId INT NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    Description VARCHAR(255),
    IsAvailable BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT FK_MenuItems_Categories FOREIGN KEY (CategoryId)
        REFERENCES Categories(Id) ON DELETE CASCADE
);

-- Orders Table
CREATE TABLE Orders (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    CustomerId INT NOT NULL,
    OrderDate DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    TotalAmount DECIMAL(10, 2) NOT NULL,
    Status ENUM('Pending', 'Preparing', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Pending',
    CONSTRAINT FK_Orders_Customers FOREIGN KEY (CustomerId)
        REFERENCES Customers(Id) ON DELETE CASCADE
);

-- OrderItems Table
CREATE TABLE OrderItems (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    OrderId INT NOT NULL,
    MenuItemId INT NOT NULL,
    Quantity INT NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    CONSTRAINT FK_OrderItems_Orders FOREIGN KEY (OrderId)
        REFERENCES Orders(Id) ON DELETE CASCADE,
    CONSTRAINT FK_OrderItems_MenuItems FOREIGN KEY (MenuItemId)
        REFERENCES MenuItems(Id) ON DELETE CASCADE
);

-- Seed default admin (password: Admin@123)
INSERT INTO Admins (Name, Email, Password, Role)
VALUES ('Super Admin', 'admin@restaurant.com',
        'Admin@123',
        'Admin');

-- Seed sample categories
INSERT INTO Categories (Name, Description) VALUES
('Starters', 'Appetizers and small bites'),
('Main Course', 'Main dishes and entrees'),
('Desserts', 'Sweet treats and desserts'),
('Beverages', 'Drinks and refreshments');

-- Seed sample menu items
INSERT INTO MenuItems (Name, CategoryId, Price, Description, IsAvailable) VALUES
('Spring Rolls', 1, 5.99, 'Crispy vegetable spring rolls', TRUE),
('Chicken Wings', 1, 8.99, 'Spicy buffalo chicken wings', TRUE),
('Grilled Salmon', 2, 18.99, 'Fresh Atlantic salmon with herbs', TRUE),
('Pasta Carbonara', 2, 14.99, 'Classic Italian pasta with bacon', TRUE),
('Chocolate Cake', 3, 7.99, 'Rich dark chocolate layer cake', TRUE),
('Ice Cream Sundae', 3, 6.99, 'Vanilla ice cream with toppings', TRUE),
('Fresh Lemonade', 4, 3.99, 'Freshly squeezed lemonade', TRUE),
('Iced Coffee', 4, 4.99, 'Cold brewed iced coffee', TRUE);
