CREATE TABLE User (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    user_name VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);
CREATE TABLE Customer (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    name VARCHAR(255),
    ccid VARCHAR(50),  -- Mã căn cước hoặc ID tùy theo ngữ cảnh
    phone VARCHAR(20),
    address VARCHAR(255),
    email VARCHAR(255),
    birth DATETIME
);
CREATE TABLE Expertise (
    expertise_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT
);
CREATE TABLE Doctor (
    doctor_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    expertise_id INT,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address VARCHAR(255),
    birthday DATE,
    email VARCHAR(255)
);
CREATE TABLE Service (
    service_id INT PRIMARY KEY AUTO_INCREMENT,
    service_name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2),
    description TEXT
);
CREATE TABLE Appointment (
    appointment_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    doctor_id INT,
    service_id INT,
    status VARCHAR(50) NOT NULL,
    duration INT,  -- Thời gian kéo dài của buổi hẹn (tính bằng phút)
    time DATETIME NOT NULL,
    description TEXT
);
