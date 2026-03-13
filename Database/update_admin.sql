USE RestaurantDB;
UPDATE Admins SET Password = '$2a$11$pmD..UdeyI9KvZr7IFtbQOzDQVKTt7ARmVkFhsF.eDM884IGQhnDW' WHERE Email = 'admin@restaurant.com';
SELECT Id, Name, Email FROM Admins;
