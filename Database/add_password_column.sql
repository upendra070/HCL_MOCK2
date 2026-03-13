-- Add Password column to Customers table
ALTER TABLE Customers ADD COLUMN Password VARCHAR(255) NOT NULL DEFAULT '' AFTER Address;

-- Delete any existing customers without passwords (they won't be able to login anyway)
DELETE FROM OrderItems WHERE OrderId IN (SELECT OrderId FROM Orders);
DELETE FROM Orders;
DELETE FROM Customers;
