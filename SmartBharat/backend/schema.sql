-- =============================================
-- Smart Bharat Database Schema
-- Run this before starting the application
-- =============================================

CREATE DATABASE IF NOT EXISTS smartbharat
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE smartbharat;

-- =============================================
-- USERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS users (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    name       VARCHAR(255) NOT NULL,
    email      VARCHAR(255) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    INDEX idx_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- COMPLAINTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS complaints (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    category    VARCHAR(255) NOT NULL,
    title       VARCHAR(500),
    description TEXT         NOT NULL,
    location    VARCHAR(500),
    status      VARCHAR(50)  NOT NULL DEFAULT 'Pending',
    created_at  DATETIME(6),
    PRIMARY KEY (id),
    INDEX idx_complaints_status (status),
    INDEX idx_complaints_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- SEED DATA (optional demo data)
-- =============================================

-- Demo user: email=citizen@smartbharat.gov.in, password=password123
-- (BCrypt hash of 'password123')
INSERT IGNORE INTO users (name, email, password) VALUES
('Ajay Kumar', 'citizen@smartbharat.gov.in', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy');

INSERT IGNORE INTO complaints (category, title, description, location, status, created_at) VALUES
('Garbage & Sanitation', 'Uncollected waste near market', 'Large trash pile uncollected for 5 days behind Sector 4 market complex.', 'Dwarka Sector 4 Market, New Delhi', 'Pending', NOW()),
('Roads & PWD', 'Pothole near main intersection', 'Deep pothole in left lane near main traffic signal, dangerous for two-wheelers.', 'Main Intersection Road, Dwarka, New Delhi', 'In Progress', NOW()),
('Water Supply & Leakage', 'Pipeline rupture at community park', 'Water pipeline rupture near playground gate causing waterlogging.', 'Sector 7 Community Park, New Delhi', 'Resolved', NOW());
