-- ============================================================
-- M&N FORENSICS — DATABASE SCHEMA
-- Run this in cPanel → phpMyAdmin → SQL tab
-- ============================================================

CREATE DATABASE IF NOT EXISTS `mnforensics_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `mnforensics_db`;

CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id`             INT UNSIGNED    NOT NULL AUTO_INCREMENT,
  `full_name`      VARCHAR(150)    NOT NULL,
  `email`          VARCHAR(255)    NOT NULL,
  `phone`          VARCHAR(50)     DEFAULT NULL,
  `service`        VARCHAR(100)    DEFAULT NULL,
  `subject`        VARCHAR(255)    NOT NULL,
  `message`        TEXT            NOT NULL,
  `date_submitted` DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `read_status`    TINYINT(1)      NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  INDEX `idx_read_status`    (`read_status`),
  INDEX `idx_date_submitted` (`date_submitted`),
  INDEX `idx_service`        (`service`(50))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
