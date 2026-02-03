USE pruebaparcial2ederandrade_db;

INSERT INTO usuarios (id, nombre, email, capital_disponible) VALUES
('a1b2c3d4-e5f6-7890-abcd-ef1234567890','Juan Pérez','juan.perez@email.com',5000.00),
('b2c3d4e5-f6g7-8901-bcde-f23456789012','María García','maria.garcia@email.com',8000.00),
('c3d4e5f6-g7h8-9012-cdef-345678901234','Carlos López','carlos.lopez@email.com',1200.00),
('d4e5f6g7-h8i9-0123-defg-456789012345','Ana Torres','ana.torres@email.com',4000.00),
('e5f6g7h8-i9j0-1234-efgh-567890123456','Luis Andrade','luis.andrade@email.com',2000.00);

INSERT INTO productos_financieros (id, nombre, descripcion, costo, porcentaje_retorno, activo) VALUES
('c3d4e5f6-g7h8-9012-cdef-345678901111','Fondo Acciones Tech','Fondo de inversión en acciones tecnológicas',1000.00,8.50,TRUE),
('d4e5f6g7-h8i9-0123-defg-456789012222','Bonos Corporativos AAA','Bonos corporativos de alta calificación',500.00,5.25,TRUE),
('e5f6g7h8-i9j0-1234-efgh-567890123333','ETF Global','ETF diversificado global',1500.00,12.00,TRUE),
('f6g7h8i9-j0k1-2345-fghi-678901234444','Fondo de Dividendos','Fondo orientado a dividendos estables',800.00,6.75,TRUE),
('a9b8c7d6-e5f4-3210-abcd-111111111111','Fondo Conservador','Instrumento conservador de renta fija',600.00,3.25,TRUE),
('b8c7d6e5-f4g3-2109-bcde-222222222222','Bonos del Tesoro','Bonos soberanos de bajo riesgo',1200.00,4.50,TRUE),
('c7d6e5f4-g3h2-1098-cdef-333333333333','Cuenta de Ahorro','Cuenta con rendimiento básico',0.00,1.50,TRUE),
('d6e5f4g3-h2i1-0987-defg-444444444444','Crowdfunding Regul.','Proyecto regulado de crowdfunding',700.00,7.10,TRUE);
