-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 03, 2026 at 11:34 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `inventory_management_system`
--

-- --------------------------------------------------------

--
-- Table structure for table `audit_logs`
--

CREATE TABLE `audit_logs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `action` varchar(50) NOT NULL,
  `table_name` varchar(100) NOT NULL,
  `record_id` bigint(20) UNSIGNED NOT NULL,
  `old_values` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`old_values`)),
  `new_values` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`new_values`)),
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `action_timestamp` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `batches`
--

CREATE TABLE `batches` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_number` varchar(100) NOT NULL,
  `mfg_date` date DEFAULT NULL,
  `exp_date` date DEFAULT NULL,
  `supplier_id` bigint(20) UNSIGNED DEFAULT NULL,
  `po_id` bigint(20) UNSIGNED DEFAULT NULL,
  `received_date` date NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `companies`
--

CREATE TABLE `companies` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(50) NOT NULL,
  `name` varchar(255) NOT NULL,
  `short_name` varchar(100) DEFAULT NULL,
  `biin` varchar(50) DEFAULT NULL,
  `tax_id` varchar(50) DEFAULT NULL,
  `registration_date` date DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `country` varchar(100) NOT NULL DEFAULT 'Bangladesh',
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `companies`
--

INSERT INTO `companies` (`id`, `code`, `name`, `short_name`, `biin`, `tax_id`, `registration_date`, `address`, `city`, `country`, `phone`, `email`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'COMP-001', 'Main Company', 'MAIN', 'BIIN-001', 'BIN-001', '2025-02-03', 'Dhaka, Bangladesh', 'Dhaka', 'Bangladesh', '01700000000', 'info@company.com', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57');

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

CREATE TABLE `customers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(50) NOT NULL,
  `name` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `country` varchar(100) NOT NULL DEFAULT 'Bangladesh',
  `credit_limit` decimal(14,2) DEFAULT NULL,
  `payment_terms` varchar(100) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`id`, `company_id`, `code`, `name`, `phone`, `email`, `address`, `city`, `country`, `credit_limit`, `payment_terms`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 'CUST-001', 'ABC Corporation', '01712223334', 'abc@corp.com', 'Dhaka, Bangladesh', NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(2, 1, 'CUST-002', 'XYZ Enterprises', '01823334445', 'xyz@enterprises.com', 'Dhaka, Bangladesh', NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(3, 1, 'CUST-003', 'Metro Trading', '01934445556', 'metro@trading.com', 'Dhaka, Bangladesh', NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(4, 1, 'CUST-004', 'Star Solutions', '01845556667', 'star@solutions.com', 'Dhaka, Bangladesh', NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(5, 1, 'CUST-005', 'Digital Services Ltd', '01956667778', 'digital@services.com', 'Dhaka, Bangladesh', NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(6, 1, 'CUST-006', 'Urban Systems', '01767778889', 'urban@systems.com', 'Dhaka, Bangladesh', NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(7, 1, 'CUST-007', 'Modern Tech Hub', '01878889990', 'modern@techhub.com', 'Dhaka, Bangladesh', NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `delivery_notes`
--

CREATE TABLE `delivery_notes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `dn_number` varchar(100) NOT NULL,
  `so_id` bigint(20) UNSIGNED NOT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `delivery_date` date NOT NULL,
  `delivered_by` bigint(20) UNSIGNED DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'DRAFT',
  `previous_status` varchar(20) DEFAULT NULL,
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `delivery_note_items`
--

CREATE TABLE `delivery_note_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `dn_id` bigint(20) UNSIGNED NOT NULL,
  `so_item_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity_delivered` decimal(12,3) NOT NULL,
  `unit_cost` decimal(12,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `goods_receive_notes`
--

CREATE TABLE `goods_receive_notes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `grn_number` varchar(100) NOT NULL,
  `po_id` bigint(20) UNSIGNED DEFAULT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `supplier_id` bigint(20) UNSIGNED NOT NULL,
  `received_date` date NOT NULL,
  `received_by` bigint(20) UNSIGNED DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'DRAFT',
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `goods_receive_notes`
--

INSERT INTO `goods_receive_notes` (`id`, `company_id`, `grn_number`, `po_id`, `warehouse_id`, `supplier_id`, `received_date`, `received_by`, `status`, `approved_by`, `approved_at`, `notes`, `created_at`, `updated_at`) VALUES
(22, 1, 'GRN-2026-0001', 56, 1, 2, '2026-01-31', NULL, 'RECEIVED', NULL, NULL, 'Goods received for PO-2026-0002', '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(23, 1, 'GRN-2026-0002', 57, 1, 3, '2026-02-02', NULL, 'RECEIVED', NULL, NULL, 'Goods received for PO-2026-0003', '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(24, 1, 'GRN-2026-0003', 59, 1, 1, '2026-01-28', NULL, 'RECEIVED', NULL, NULL, 'Goods received for PO-2026-0005', '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(25, 1, 'GRN-2026-0004', 60, 1, 5, '2026-01-24', NULL, 'RECEIVED', NULL, NULL, 'Goods received for PO-2026-0006', '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `grn_items`
--

CREATE TABLE `grn_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `grn_id` bigint(20) UNSIGNED NOT NULL,
  `po_item_id` bigint(20) UNSIGNED DEFAULT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity_received` decimal(12,3) NOT NULL,
  `unit_cost` decimal(12,2) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `grn_items`
--

INSERT INTO `grn_items` (`id`, `grn_id`, `po_item_id`, `item_id`, `batch_id`, `quantity_received`, `unit_cost`, `notes`, `created_at`, `updated_at`) VALUES
(66, 22, 124, 189, NULL, 10.000, 54400.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(67, 22, 125, 194, NULL, 6.000, 2800.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(68, 22, 126, 195, NULL, 5.000, 640.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(69, 22, 127, 196, NULL, 14.000, 5200.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(70, 23, 128, 201, NULL, 16.000, 280.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(71, 23, 129, 202, NULL, 16.000, 96.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(72, 23, 130, 203, NULL, 20.000, 224.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(73, 24, 133, 190, NULL, 24.000, 36000.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(74, 24, 134, 192, NULL, 8.000, 17600.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(75, 24, 135, 197, NULL, 8.000, 2000.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(76, 25, 136, 205, NULL, 13.000, 6800.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(77, 25, 137, 206, NULL, 22.000, 9600.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(78, 25, 138, 207, NULL, 13.000, 12000.00, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `items`
--

CREATE TABLE `items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `sku` varchar(100) NOT NULL,
  `name_en` varchar(255) NOT NULL,
  `name_bn` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `category_id` bigint(20) UNSIGNED NOT NULL,
  `uom_id` bigint(20) UNSIGNED NOT NULL,
  `reorder_level` decimal(12,3) NOT NULL DEFAULT 0.000,
  `reorder_qty` decimal(12,3) NOT NULL DEFAULT 0.000,
  `vat_rate_id` bigint(20) UNSIGNED NOT NULL,
  `is_batch_enabled` tinyint(1) NOT NULL DEFAULT 0,
  `is_expirable` tinyint(1) NOT NULL DEFAULT 0,
  `barcode` varchar(100) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `items`
--

INSERT INTO `items` (`id`, `company_id`, `sku`, `name_en`, `name_bn`, `description`, `category_id`, `uom_id`, `reorder_level`, `reorder_qty`, `vat_rate_id`, `is_batch_enabled`, `is_expirable`, `barcode`, `is_active`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 1, 'ITEM-001', 'Laptop Computer', 'ল্যাপটপ কম্পিউটার', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 04:52:56', '2026-02-02 04:52:56'),
(2, 1, 'ITEM-002', 'USB Cable', 'ইউএসবি কেবল', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 04:52:56', '2026-02-02 04:52:56'),
(3, 1, 'ITEM-003', 'A4 Paper', 'এ৪ কাগজ', NULL, 2, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 04:52:56', '2026-02-02 04:52:56'),
(4, 1, 'ITEM-004', 'Ball Pen', 'বল কলম', NULL, 2, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 04:52:56', '2026-02-02 04:52:56'),
(5, 1, 'ITEM-005', 'Monitor', 'মনিটর', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 04:52:56', '2026-02-02 04:52:56'),
(6, 1, 'ITEM-006', 'USB Cable 2m', 'ইউএসবি কেবল', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(7, 1, 'ITEM-007', 'A4 Paper Ream', 'এ৪ কাগজ পাকেট', NULL, 2, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(8, 1, 'ITEM-008', 'Ball Pen Pack', 'বল কলম প্যাক', NULL, 2, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(9, 1, 'ITEM-009', 'Notebook A4', 'নোটবুক', NULL, 2, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(10, 1, 'ITEM-010', 'Pencil Box 12', 'পেন্সিল বক্স', NULL, 2, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(11, 1, 'ITEM-011', 'Office Table', 'অফিস টেবিল', NULL, 3, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(12, 1, 'ITEM-012', 'Office Chair', 'অফিস চেয়ার', NULL, 3, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(13, 1, 'ITEM-013', 'Filing Cabinet', 'ফাইলিং ক্যাবিনেট', NULL, 3, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(14, 1, 'ITEM-014', 'Bookshelf', 'বুক শেলফ', NULL, 3, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(15, 1, 'ITEM-015', 'Power Drill', 'পাওয়ার ড্রিল', NULL, 4, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(16, 1, 'ITEM-016', 'Cordless Screwdriver', 'স্ক্রু ড্রাইভার', NULL, 4, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(17, 1, 'ITEM-017', 'Tool Set 25Pcs', 'টুল সেট', NULL, 4, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(18, 1, 'ITEM-018', 'Safety Helmet', 'নিরাপত্তা হেলমেট', NULL, 4, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(19, 1, 'ITEM-019', 'LED Desk Lamp', 'ডেস্ক ল্যাম্প', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(20, 1, 'ITEM-020', 'Printer HP A4', 'এইচপি প্রিন্টার', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(21, 1, 'ITEM-021', 'Scanner Document', 'ডকুমেন্ট স্ক্যানার', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(22, 1, 'ITEM-022', 'Web Camera', 'ওয়েব ক্যামেরা', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(23, 1, 'ITEM-023', 'Speaker Portable', 'পোর্টেবল স্পীকার', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(24, 1, 'ITEM-024', 'Headphones Wireless', 'ওয়্যারলেস হেডফোন', NULL, 1, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(25, 1, 'ITEM-025', 'Sticky Notes Pack', 'স্টিকি নোট প্যাক', NULL, 2, 1, 0.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 07:41:35', '2026-02-02 07:41:35'),
(188, 1, 'LAPTOP-001', 'Dell Latitude 5420', 'ডেল ল্যাপটপ', 'High quality dell latitude 5420', 1, 1, 5.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(189, 1, 'LAPTOP-002', 'HP ProBook 450', 'এইচপি ল্যাপটপ', 'High quality hp probook 450', 1, 1, 5.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(190, 1, 'DESKTOP-001', 'Desktop PC i5-12400', 'ডেস্কটপ কম্পিউটার', 'High quality desktop pc i5-12400', 1, 1, 10.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(191, 1, 'MONITOR-001', 'Dell 24\" LED Monitor', 'মনিটর', 'High quality dell 24\" led monitor', 1, 1, 10.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(192, 1, 'MONITOR-002', 'LG 27\" IPS Monitor', 'এলজি মনিটর', 'High quality lg 27\" ips monitor', 1, 1, 8.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(193, 1, 'MOUSE-001', 'Logitech Wireless Mouse', 'মাউস', 'High quality logitech wireless mouse', 4, 1, 50.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(194, 1, 'KEYBOARD-001', 'Mechanical Keyboard RGB', 'কীবোর্ড', 'High quality mechanical keyboard rgb', 4, 1, 30.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(195, 1, 'USB-001', 'USB 3.0 Flash Drive 64GB', 'ইউএসবি ড্রাইভ', 'High quality usb 3.0 flash drive 64gb', 4, 1, 100.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(196, 1, 'HDD-001', 'External HDD 2TB', 'হার্ড ডিস্ক', 'High quality external hdd 2tb', 4, 1, 20.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(197, 1, 'WEBCAM-001', 'HD Webcam 1080p', 'ওয়েবক্যাম', 'High quality hd webcam 1080p', 4, 1, 15.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(198, 1, 'ROUTER-001', 'TP-Link WiFi Router', 'রাউটার', 'High quality tp-link wifi router', 5, 1, 25.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(199, 1, 'SWITCH-001', '24-Port Gigabit Switch', 'নেটওয়ার্ক স্যুইচ', 'High quality 24-port gigabit switch', 5, 1, 10.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(200, 1, 'CABLE-001', 'CAT6 Cable 305m', 'নেটওয়ার্ক ক্যাবল', 'High quality cat6 cable 305m', 5, 1, 5.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(201, 1, 'PAPER-001', 'A4 Paper (500 sheets)', 'এ৪ কাগজ', 'High quality a4 paper (500 sheets)', 2, 1, 100.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(202, 1, 'PEN-001', 'Ball Pen (Pack of 10)', 'বল কলম', 'High quality ball pen (pack of 10)', 2, 1, 200.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(203, 1, 'MARKER-001', 'Whiteboard Marker Set', 'মার্কার', 'High quality whiteboard marker set', 2, 1, 50.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(204, 1, 'FOLDER-001', 'Document Folder', 'ফোল্ডার', 'High quality document folder', 2, 1, 150.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(205, 1, 'DESK-001', 'Office Desk 120x60cm', 'অফিস ডেস্ক', 'High quality office desk 120x60cm', 3, 1, 5.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(206, 1, 'CHAIR-001', 'Ergonomic Office Chair', 'অফিস চেয়ার', 'High quality ergonomic office chair', 3, 1, 10.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(207, 1, 'CABINET-001', 'Filing Cabinet 4-Drawer', 'ফাইল ক্যাবিনেট', 'High quality filing cabinet 4-drawer', 3, 1, 5.000, 0.000, 1, 0, 0, NULL, 1, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `item_categories`
--

CREATE TABLE `item_categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `name_en` varchar(100) NOT NULL,
  `name_bn` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `item_categories`
--

INSERT INTO `item_categories` (`id`, `company_id`, `name_en`, `name_bn`, `description`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 'Electronics', 'ইলেকট্রনিক্স', 'Electronic items and gadgets', 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(2, 1, 'Office Supplies', 'অফিস সরঞ্জাম', 'Office stationery and supplies', 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(3, 1, 'Furniture', 'আসবাবপত্র', 'Office furniture', 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(4, 1, 'Computer Accessories', 'কম্পিউটার আনুষাঙ্গিক', 'Computer peripherals', 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(5, 1, 'Networking', 'নেটওয়ার্কিং', 'Network equipment', 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_02_01_000001_create_companies_table', 1),
(5, '2026_02_01_000002_create_permissions_table', 1),
(6, '2026_02_01_000003_create_roles_table', 1),
(7, '2026_02_01_000004_create_role_permissions_table', 1),
(8, '2026_02_01_000006_create_user_roles_table', 1),
(9, '2026_02_01_000007_create_status_types_table', 1),
(10, '2026_02_01_000008_create_item_categories_table', 1),
(11, '2026_02_01_000009_create_units_of_measure_table', 1),
(12, '2026_02_01_000010_create_vat_rates_table', 1),
(13, '2026_02_01_000011_create_transaction_types_table', 1),
(14, '2026_02_01_000012_create_warehouses_table', 1),
(15, '2026_02_01_000013_create_user_warehouses_table', 1),
(16, '2026_02_01_000014_create_suppliers_table', 1),
(17, '2026_02_01_000015_create_customers_table', 1),
(18, '2026_02_01_000016_create_items_table', 1),
(19, '2026_02_01_000017_create_batches_table', 1),
(20, '2026_02_01_000018_create_stock_transactions_table', 1),
(21, '2026_02_01_000019_create_stock_balance_table', 1),
(22, '2026_02_01_000020_create_purchase_orders_table', 1),
(23, '2026_02_01_000021_create_purchase_order_items_table', 1),
(24, '2026_02_01_000022_create_goods_receive_notes_table', 1),
(25, '2026_02_01_000023_create_grn_items_table', 1),
(26, '2026_02_01_000024_create_supplier_invoices_table', 1),
(27, '2026_02_01_000025_create_purchase_returns_table', 1),
(28, '2026_02_01_000026_create_purchase_return_items_table', 1),
(29, '2026_02_01_000027_create_sales_orders_table', 1),
(30, '2026_02_01_000028_create_sales_order_items_table', 1),
(31, '2026_02_01_000029_create_delivery_notes_table', 1),
(32, '2026_02_01_000030_create_delivery_note_items_table', 1),
(33, '2026_02_01_000031_create_sales_invoices_table', 1),
(34, '2026_02_01_000032_create_sales_returns_table', 1),
(35, '2026_02_01_000033_create_sales_return_items_table', 1),
(36, '2026_02_01_000034_create_stock_transfers_table', 1),
(37, '2026_02_01_000035_create_stock_transfer_items_table', 1),
(38, '2026_02_01_000036_create_stock_adjustments_table', 1),
(39, '2026_02_01_000037_create_stock_adjustment_items_table', 1),
(40, '2026_02_01_000038_create_audit_logs_table', 1),
(41, '2026_02_01_000039_create_stock_transaction_immutability_trigger', 1),
(42, '2026_02_02_000000_add_fifo_index_to_stock_transactions', 1),
(43, '2026_02_02_050131_create_personal_access_tokens_table', 1),
(44, '2026_02_02_000001_add_company_to_users_table', 2);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `permissions`
--

CREATE TABLE `permissions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `module` varchar(50) NOT NULL,
  `action` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `permissions`
--

INSERT INTO `permissions` (`id`, `module`, `action`, `description`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'items', 'create', 'Create new items', 1, NULL, NULL),
(2, 'items', 'read', 'View items', 1, NULL, NULL),
(3, 'items', 'update', 'Update items', 1, NULL, NULL),
(4, 'items', 'delete', 'Delete items', 1, NULL, NULL),
(5, 'purchases', 'create', 'Create purchase orders', 1, NULL, NULL),
(6, 'purchases', 'read', 'View purchase orders', 1, NULL, NULL),
(7, 'purchases', 'update', 'Update purchase orders', 1, NULL, NULL),
(8, 'purchases', 'approve', 'Approve purchase orders', 1, NULL, NULL),
(9, 'purchases', 'delete', 'Delete purchase orders', 1, NULL, NULL),
(10, 'sales', 'create', 'Create sales orders', 1, NULL, NULL),
(11, 'sales', 'read', 'View sales orders', 1, NULL, NULL),
(12, 'sales', 'update', 'Update sales orders', 1, NULL, NULL),
(13, 'sales', 'approve', 'Approve sales orders', 1, NULL, NULL),
(14, 'sales', 'delete', 'Delete sales orders', 1, NULL, NULL),
(15, 'stock', 'read', 'View stock', 1, NULL, NULL),
(16, 'stock', 'transfer', 'Transfer stock', 1, NULL, NULL),
(17, 'stock', 'adjust', 'Adjust stock', 1, NULL, NULL),
(18, 'stock', 'approve', 'Approve stock adjustments', 1, NULL, NULL),
(19, 'reports', 'read', 'View reports', 1, NULL, NULL),
(20, 'reports', 'export', 'Export reports', 1, NULL, NULL),
(21, 'audit', 'read', 'View audit logs', 1, NULL, NULL),
(22, 'admin', 'manage_users', 'Manage users', 1, NULL, NULL),
(23, 'admin', 'manage_roles', 'Manage roles', 1, NULL, NULL),
(24, 'admin', 'manage_warehouses', 'Manage warehouses', 1, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 1, 'auth-token', 'cd144ef5bf21184ca6b55e90e51578fa3dff33e416fea11e8af35f4b8f512988', '[\"*\"]', NULL, NULL, '2026-02-02 06:42:12', '2026-02-02 06:42:12'),
(2, 'App\\Models\\User', 1, 'auth-token', 'ef4cc4024b676ff53b29b66d5b1299d17b14e1cba45584ffca2c54f5d0fa32f8', '[\"*\"]', NULL, NULL, '2026-02-02 07:12:22', '2026-02-02 07:12:22'),
(5, 'App\\Models\\User', 1, 'auth-token', '8bf8267227397bbe412070202feb679f6414b0cc5ca7433b538de9c14def6c7e', '[\"*\"]', '2026-02-02 08:06:10', NULL, '2026-02-02 07:30:19', '2026-02-02 08:06:10'),
(6, 'App\\Models\\User', 1, 'auth-token', '5ec533fc8128152285216e77fa94e27feb2741971f2716b4c41d9ade7a222d0f', '[\"*\"]', '2026-02-02 08:06:34', NULL, '2026-02-02 07:31:15', '2026-02-02 08:06:34'),
(7, 'App\\Models\\User', 1, 'auth-token', '9c0d12a084233cfb0b15ed28f99e9fb9f9c9176856f3dd4bb31e863c17fb52bd', '[\"*\"]', '2026-02-02 08:19:02', NULL, '2026-02-02 08:18:56', '2026-02-02 08:19:02'),
(8, 'App\\Models\\User', 1, 'auth-token', 'abe6691d2846c5d189d995904dbbb77df781bceff0dab240e5e5193bda7adc57', '[\"*\"]', '2026-02-02 08:19:25', NULL, '2026-02-02 08:19:24', '2026-02-02 08:19:25'),
(9, 'App\\Models\\User', 1, 'auth-token', '51726fad5b17767be5ee0a5ac88467187796e96744ea446891d6e80ee3e3d941', '[\"*\"]', '2026-02-02 08:19:34', NULL, '2026-02-02 08:19:34', '2026-02-02 08:19:34'),
(10, 'App\\Models\\User', 1, 'auth-token', 'af7d75836fcf9c97af588def4ac79c4b31623bc9f16af186bbfc82ca69efca46', '[\"*\"]', '2026-02-02 08:19:40', NULL, '2026-02-02 08:19:40', '2026-02-02 08:19:40'),
(11, 'App\\Models\\User', 1, 'auth-token', '2637cbbab26ef7e74e5a8ed62d90ff51e4e087fcbc9a44107d3f57fe2c5576b3', '[\"*\"]', NULL, NULL, '2026-02-02 08:19:58', '2026-02-02 08:19:58'),
(12, 'App\\Models\\User', 1, 'auth-token', 'cf17425fe45a6dbff4b0e8da4716e3b219213a7c361244ff20fac293521538ef', '[\"*\"]', NULL, NULL, '2026-02-02 08:25:17', '2026-02-02 08:25:17'),
(13, 'App\\Models\\User', 1, 'auth-token', 'a1bebfa857ca2698820ee84e4306fd00fc86ab6c8ef094aff567fc41a76174fc', '[\"*\"]', NULL, NULL, '2026-02-02 22:16:18', '2026-02-02 22:16:18'),
(14, 'App\\Models\\User', 1, 'auth-token', 'f6ef1d0774024c1d32af330c5f7dded5456446f7a96eb0ffb487a8c82ca736f6', '[\"*\"]', NULL, NULL, '2026-02-02 22:36:48', '2026-02-02 22:36:48'),
(15, 'App\\Models\\User', 1, 'auth-token', 'f110e82bc3c138c37de11fe4eb824e16ee2c8a507a58cbb721935ddb800ee880', '[\"*\"]', NULL, NULL, '2026-02-02 22:37:10', '2026-02-02 22:37:10'),
(16, 'App\\Models\\User', 1, 'auth-token', 'd2a884e004ff7bdec510cd4d3fe554d97ec8810d8cf61a7400e2bb97c29c4dfe', '[\"*\"]', '2026-02-02 22:58:20', NULL, '2026-02-02 22:58:18', '2026-02-02 22:58:20'),
(18, 'App\\Models\\User', 1, 'auth-token', 'a21c94acfc153bc1faeda47ee506a5a5a1e951770a97c1967d94fe19fdd0f729', '[\"*\"]', NULL, NULL, '2026-02-03 00:36:38', '2026-02-03 00:36:38'),
(19, 'App\\Models\\User', 1, 'auth-token', 'dcfa6fce33bec27d0c084db458dc4b522b7226297e8a1a4b57573169ba2db776', '[\"*\"]', NULL, NULL, '2026-02-03 00:39:05', '2026-02-03 00:39:05'),
(20, 'App\\Models\\User', 1, 'auth-token', '21fa846c49973bc68680891d4154d0b99b360d7978c82aacb4576bcbc8cbaac5', '[\"*\"]', NULL, NULL, '2026-02-03 00:41:34', '2026-02-03 00:41:34'),
(21, 'App\\Models\\User', 1, 'auth-token', '389d8177270f506f1de57fbecf4da5afabb9c476c59923ac2a0afc38e7fd2ef6', '[\"*\"]', NULL, NULL, '2026-02-03 00:42:24', '2026-02-03 00:42:24'),
(22, 'App\\Models\\User', 1, 'auth-token', 'b38af0fa00dcc2b85d1cbbed3b9b088b74c87260f70dfa0756266701423a69af', '[\"*\"]', '2026-02-03 04:10:49', NULL, '2026-02-03 00:42:42', '2026-02-03 04:10:49');

-- --------------------------------------------------------

--
-- Table structure for table `purchase_orders`
--

CREATE TABLE `purchase_orders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `po_number` varchar(100) NOT NULL,
  `supplier_id` bigint(20) UNSIGNED NOT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `po_date` date NOT NULL,
  `expected_delivery_date` date DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'DRAFT',
  `previous_status` varchar(20) DEFAULT NULL,
  `currency_code` char(3) NOT NULL DEFAULT 'BDT',
  `notes` text DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `purchase_orders`
--

INSERT INTO `purchase_orders` (`id`, `company_id`, `po_number`, `supplier_id`, `warehouse_id`, `po_date`, `expected_delivery_date`, `status`, `previous_status`, `currency_code`, `notes`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 1, 'PO-2026-001', 2, 1, '2026-01-04', '2026-02-14', 'Received', NULL, 'BDT', 'Sample purchase order #1', NULL, '2026-02-02 07:46:12', '2026-02-02 07:46:12'),
(3, 1, 'PO-2026-002', 2, 2, '2026-02-02', '2026-02-09', 'Draft', NULL, 'BDT', 'Description', NULL, '2026-02-02 08:12:15', '2026-02-02 08:12:15'),
(4, 1, 'PO-2026-003', 2, 2, '2026-02-01', '2026-02-11', 'Draft', NULL, 'BDT', 'note', NULL, '2026-02-02 08:17:20', '2026-02-02 08:17:20'),
(5, 1, 'PO-2026-004', 2, 2, '2026-02-01', '2026-02-10', 'Draft', NULL, 'BDT', 'Note', NULL, '2026-02-02 08:23:09', '2026-02-02 08:23:09'),
(55, 1, 'PO-2026-0001', 1, 1, '2026-01-14', NULL, 'DRAFT', NULL, 'BDT', 'Purchase order for Tech World Ltd', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(56, 1, 'PO-2026-0002', 2, 1, '2026-01-19', NULL, 'APPROVED', NULL, 'BDT', 'Purchase order for Computer Zone', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(57, 1, 'PO-2026-0003', 3, 1, '2026-01-20', NULL, 'APPROVED', NULL, 'BDT', 'Purchase order for Office Mart', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(58, 1, 'PO-2026-0004', 4, 1, '2026-01-20', NULL, 'DRAFT', NULL, 'BDT', 'Purchase order for Global Electronics', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(59, 1, 'PO-2026-0005', 1, 1, '2026-01-07', NULL, 'APPROVED', NULL, 'BDT', 'Purchase order for Tech World Ltd', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(60, 1, 'PO-2026-0006', 5, 1, '2026-01-23', NULL, 'APPROVED', NULL, 'BDT', 'Purchase order for Premium Supplies Co', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(61, 1, 'PO-2026-0007', 2, 1, '2026-01-07', NULL, 'DRAFT', NULL, 'BDT', 'Purchase order for Computer Zone', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(62, 1, 'PO-2026-0008', 3, 1, '2026-01-12', NULL, 'APPROVED', NULL, 'BDT', 'Purchase order for Office Mart', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `purchase_order_items`
--

CREATE TABLE `purchase_order_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `po_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_number` varchar(100) DEFAULT NULL,
  `mfg_date` date DEFAULT NULL,
  `exp_date` date DEFAULT NULL,
  `quantity_ordered` decimal(12,3) NOT NULL,
  `unit_price` decimal(12,2) NOT NULL,
  `vat_rate_id` bigint(20) UNSIGNED NOT NULL,
  `vat_rate_snapshot` decimal(5,2) NOT NULL,
  `vat_amount` decimal(14,2) NOT NULL,
  `line_total` decimal(14,2) NOT NULL,
  `quantity_received` decimal(12,3) NOT NULL DEFAULT 0.000,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `purchase_order_items`
--

INSERT INTO `purchase_order_items` (`id`, `po_id`, `item_id`, `batch_number`, `mfg_date`, `exp_date`, `quantity_ordered`, `unit_price`, `vat_rate_id`, `vat_rate_snapshot`, `vat_amount`, `line_total`, `quantity_received`, `notes`, `created_at`, `updated_at`) VALUES
(121, 55, 188, NULL, NULL, NULL, 20.000, 60000.00, 1, 15.00, 180000.00, 1380000.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(122, 55, 191, NULL, NULL, NULL, 18.000, 12000.00, 1, 15.00, 32400.00, 248400.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(123, 55, 193, NULL, NULL, NULL, 14.000, 960.00, 1, 15.00, 2016.00, 15456.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(124, 56, 189, NULL, NULL, NULL, 10.000, 54400.00, 1, 15.00, 81600.00, 625600.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(125, 56, 194, NULL, NULL, NULL, 6.000, 2800.00, 1, 15.00, 2520.00, 19320.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(126, 56, 195, NULL, NULL, NULL, 5.000, 640.00, 1, 15.00, 480.00, 3680.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(127, 56, 196, NULL, NULL, NULL, 14.000, 5200.00, 1, 15.00, 10920.00, 83720.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(128, 57, 201, NULL, NULL, NULL, 16.000, 280.00, 1, 15.00, 672.00, 5152.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(129, 57, 202, NULL, NULL, NULL, 16.000, 96.00, 1, 15.00, 230.40, 1766.40, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(130, 57, 203, NULL, NULL, NULL, 20.000, 224.00, 1, 15.00, 672.00, 5152.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(131, 58, 198, NULL, NULL, NULL, 9.000, 1760.00, 1, 15.00, 2376.00, 18216.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(132, 58, 199, NULL, NULL, NULL, 14.000, 6800.00, 1, 15.00, 14280.00, 109480.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(133, 59, 190, NULL, NULL, NULL, 24.000, 36000.00, 1, 15.00, 129600.00, 993600.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(134, 59, 192, NULL, NULL, NULL, 8.000, 17600.00, 1, 15.00, 21120.00, 161920.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(135, 59, 197, NULL, NULL, NULL, 8.000, 2000.00, 1, 15.00, 2400.00, 18400.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(136, 60, 205, NULL, NULL, NULL, 13.000, 6800.00, 1, 15.00, 13260.00, 101660.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(137, 60, 206, NULL, NULL, NULL, 22.000, 9600.00, 1, 15.00, 31680.00, 242880.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(138, 60, 207, NULL, NULL, NULL, 13.000, 12000.00, 1, 15.00, 23400.00, 179400.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(139, 61, 200, NULL, NULL, NULL, 11.000, 9600.00, 1, 15.00, 15840.00, 121440.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(140, 62, 204, NULL, NULL, NULL, 7.000, 36.00, 1, 15.00, 37.80, 289.80, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `purchase_returns`
--

CREATE TABLE `purchase_returns` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `return_number` varchar(100) NOT NULL,
  `grn_id` bigint(20) UNSIGNED NOT NULL,
  `return_date` date NOT NULL,
  `reason_code` varchar(50) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `purchase_return_items`
--

CREATE TABLE `purchase_return_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `return_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity_returned` decimal(12,3) NOT NULL,
  `unit_cost` decimal(12,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `company_id`, `name`, `description`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 'admin', 'System Administrator', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57'),
(2, 1, 'warehouse_manager', 'Warehouse manager', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57'),
(3, 1, 'purchase_officer', 'Purchase officer', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57'),
(4, 1, 'sales_officer', 'Sales officer', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57'),
(5, 1, 'stock_officer', 'Stock officer', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57'),
(6, 1, 'accounts_officer', 'Accounts officer', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57'),
(7, 1, 'report_officer', 'Report officer', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57'),
(8, 1, 'delivery_officer', 'Delivery officer', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57'),
(9, 1, 'grn_officer', 'Grn officer', 1, '2026-02-02 22:57:57', '2026-02-02 22:57:57');

-- --------------------------------------------------------

--
-- Table structure for table `role_permissions`
--

CREATE TABLE `role_permissions` (
  `role_id` bigint(20) UNSIGNED NOT NULL,
  `permission_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sales_invoices`
--

CREATE TABLE `sales_invoices` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `si_number` varchar(100) NOT NULL,
  `dn_id` bigint(20) UNSIGNED NOT NULL,
  `so_id` bigint(20) UNSIGNED NOT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `warehouse_code_snapshot` varchar(50) NOT NULL,
  `warehouse_name_snapshot` varchar(255) NOT NULL,
  `customer_id` bigint(20) UNSIGNED DEFAULT NULL,
  `customer_name` varchar(255) NOT NULL,
  `invoice_date` date NOT NULL,
  `currency_code` char(3) NOT NULL DEFAULT 'BDT',
  `subtotal` decimal(14,2) NOT NULL,
  `vat_total` decimal(14,2) NOT NULL,
  `invoice_total` decimal(14,2) NOT NULL,
  `payment_status` varchar(20) NOT NULL DEFAULT 'UNPAID',
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sales_orders`
--

CREATE TABLE `sales_orders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `so_number` varchar(100) NOT NULL,
  `customer_id` bigint(20) UNSIGNED DEFAULT NULL,
  `customer_name` varchar(255) NOT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `warehouse_code_snapshot` varchar(50) NOT NULL,
  `warehouse_name_snapshot` varchar(255) NOT NULL,
  `so_date` date NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'DRAFT',
  `previous_status` varchar(20) DEFAULT NULL,
  `currency_code` char(3) NOT NULL DEFAULT 'BDT',
  `notes` text DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sales_orders`
--

INSERT INTO `sales_orders` (`id`, `company_id`, `so_number`, `customer_id`, `customer_name`, `warehouse_id`, `warehouse_code_snapshot`, `warehouse_name_snapshot`, `so_date`, `status`, `previous_status`, `currency_code`, `notes`, `created_by`, `created_at`, `updated_at`) VALUES
(25, 1, 'SO-2026-0001', 1, 'ABC Corporation', 1, 'WH-MAIN', 'Main Warehouse', '2026-01-18', 'draft', NULL, 'BDT', 'Sales order for ABC Corporation', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(26, 1, 'SO-2026-0002', 2, 'XYZ Enterprises', 1, 'WH-MAIN', 'Main Warehouse', '2026-01-27', 'draft', NULL, 'BDT', 'Sales order for XYZ Enterprises', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(27, 1, 'SO-2026-0003', 3, 'Metro Trading', 1, 'WH-MAIN', 'Main Warehouse', '2026-01-20', 'draft', NULL, 'BDT', 'Sales order for Metro Trading', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(28, 1, 'SO-2026-0004', 4, 'Star Solutions', 1, 'WH-MAIN', 'Main Warehouse', '2026-01-16', 'draft', NULL, 'BDT', 'Sales order for Star Solutions', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(29, 1, 'SO-2026-0005', 5, 'Digital Services Ltd', 1, 'WH-MAIN', 'Main Warehouse', '2026-01-27', 'draft', NULL, 'BDT', 'Sales order for Digital Services Ltd', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(30, 1, 'SO-2026-0006', 6, 'Urban Systems', 1, 'WH-MAIN', 'Main Warehouse', '2026-01-14', 'draft', NULL, 'BDT', 'Sales order for Urban Systems', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `sales_order_items`
--

CREATE TABLE `sales_order_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `so_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `quantity_ordered` decimal(12,3) NOT NULL,
  `unit_price` decimal(12,2) NOT NULL,
  `vat_rate_id` bigint(20) UNSIGNED NOT NULL,
  `vat_rate_snapshot` decimal(5,2) NOT NULL,
  `vat_amount` decimal(14,2) NOT NULL,
  `line_total` decimal(14,2) NOT NULL,
  `quantity_delivered` decimal(12,3) NOT NULL DEFAULT 0.000,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sales_order_items`
--

INSERT INTO `sales_order_items` (`id`, `so_id`, `item_id`, `quantity_ordered`, `unit_price`, `vat_rate_id`, `vat_rate_snapshot`, `vat_amount`, `line_total`, `quantity_delivered`, `notes`, `created_at`, `updated_at`) VALUES
(45, 25, 188, 9.000, 75000.00, 1, 15.00, 101250.00, 776250.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(46, 25, 193, 7.000, 1200.00, 1, 15.00, 1260.00, 9660.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(47, 26, 189, 4.000, 68000.00, 1, 15.00, 40800.00, 312800.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(48, 26, 194, 10.000, 3500.00, 1, 15.00, 5250.00, 40250.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(49, 26, 195, 5.000, 800.00, 1, 15.00, 600.00, 4600.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(50, 27, 201, 7.000, 350.00, 1, 15.00, 367.50, 2817.50, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(51, 27, 202, 9.000, 120.00, 1, 15.00, 162.00, 1242.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(52, 28, 191, 2.000, 15000.00, 1, 15.00, 4500.00, 34500.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(53, 29, 190, 2.000, 45000.00, 1, 15.00, 13500.00, 103500.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(54, 29, 192, 3.000, 22000.00, 1, 15.00, 9900.00, 75900.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(55, 30, 198, 2.000, 2200.00, 1, 15.00, 660.00, 5060.00, 0.000, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `sales_returns`
--

CREATE TABLE `sales_returns` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `return_number` varchar(100) NOT NULL,
  `dn_id` bigint(20) UNSIGNED NOT NULL,
  `return_date` date NOT NULL,
  `reason_code` varchar(50) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sales_return_items`
--

CREATE TABLE `sales_return_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `return_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity_returned` decimal(12,3) NOT NULL,
  `unit_price` decimal(12,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `status_types`
--

CREATE TABLE `status_types` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `module` varchar(50) NOT NULL,
  `status_code` varchar(20) NOT NULL,
  `display_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `status_types`
--

INSERT INTO `status_types` (`id`, `module`, `status_code`, `display_name`) VALUES
(1, 'purchase_orders', 'DRAFT', 'Draft PO'),
(2, 'purchase_orders', 'SUBMITTED', 'Submitted PO'),
(3, 'purchase_orders', 'APPROVED', 'Approved PO'),
(4, 'purchase_orders', 'CANCELLED', 'Cancelled PO'),
(5, 'goods_receive_notes', 'DRAFT', 'Draft GRN'),
(6, 'goods_receive_notes', 'SUBMITTED', 'Submitted GRN'),
(7, 'goods_receive_notes', 'APPROVED', 'Approved GRN'),
(8, 'goods_receive_notes', 'REJECTED', 'Rejected GRN'),
(9, 'sales_orders', 'DRAFT', 'Draft SO'),
(10, 'sales_orders', 'SUBMITTED', 'Submitted SO'),
(11, 'sales_orders', 'APPROVED', 'Approved SO'),
(12, 'sales_orders', 'DELIVERED', 'Delivered SO'),
(13, 'sales_orders', 'CANCELLED', 'Cancelled SO'),
(14, 'delivery_notes', 'DRAFT', 'Draft DN'),
(15, 'delivery_notes', 'SUBMITTED', 'Submitted DN'),
(16, 'delivery_notes', 'APPROVED', 'Approved DN'),
(17, 'delivery_notes', 'DELIVERED', 'Delivered DN'),
(18, 'sales_invoices', 'UNPAID', 'Unpaid'),
(19, 'sales_invoices', 'PARTIAL', 'Partially Paid'),
(20, 'sales_invoices', 'PAID', 'Paid'),
(21, 'supplier_invoices', 'PENDING', 'Pending'),
(22, 'supplier_invoices', 'PARTIAL', 'Partially Paid'),
(23, 'supplier_invoices', 'PAID', 'Paid'),
(24, 'stock_transfers', 'DRAFT', 'Draft Transfer'),
(25, 'stock_transfers', 'APPROVED', 'Approved Transfer'),
(26, 'stock_transfers', 'IN_TRANSIT', 'In Transit'),
(27, 'stock_transfers', 'RECEIVED', 'Received Transfer'),
(28, 'stock_adjustments', 'DRAFT', 'Draft Adjustment'),
(29, 'stock_adjustments', 'SUBMITTED', 'Submitted Adjustment'),
(30, 'stock_adjustments', 'APPROVED', 'Approved Adjustment'),
(31, 'stock_adjustments', 'REJECTED', 'Rejected Adjustment');

-- --------------------------------------------------------

--
-- Table structure for table `stock_adjustments`
--

CREATE TABLE `stock_adjustments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `adjustment_number` varchar(100) NOT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `adjustment_date` date NOT NULL,
  `adjustment_type` varchar(50) NOT NULL,
  `reason_notes` text DEFAULT NULL,
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'DRAFT',
  `created_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `stock_adjustments`
--

INSERT INTO `stock_adjustments` (`id`, `company_id`, `adjustment_number`, `warehouse_id`, `adjustment_date`, `adjustment_type`, `reason_notes`, `approved_by`, `approved_at`, `status`, `created_by`, `created_at`, `updated_at`) VALUES
(2, 1, 'SA-2026-0001', 1, '2026-02-01', 'VARIANCE', 'Physical count adjustment', NULL, NULL, 'draft', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(3, 1, 'SA-2026-0002', 1, '2026-02-02', 'VARIANCE', 'Physical count adjustment', NULL, NULL, 'draft', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `stock_adjustment_items`
--

CREATE TABLE `stock_adjustment_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `adjustment_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity_adjusted` decimal(12,3) NOT NULL,
  `unit_cost` decimal(12,2) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `stock_adjustment_items`
--

INSERT INTO `stock_adjustment_items` (`id`, `adjustment_id`, `item_id`, `batch_id`, `quantity_adjusted`, `unit_cost`, `notes`, `created_at`, `updated_at`) VALUES
(1, 2, 189, NULL, 2.000, NULL, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(2, 3, 194, NULL, 0.000, NULL, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `stock_balance`
--

CREATE TABLE `stock_balance` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `batch_key` bigint(20) UNSIGNED GENERATED ALWAYS AS (ifnull(`batch_id`,0)) STORED,
  `quantity_on_hand` decimal(12,3) NOT NULL DEFAULT 0.000,
  `quantity_reserved` decimal(12,3) NOT NULL DEFAULT 0.000,
  `quantity_available` decimal(12,3) GENERATED ALWAYS AS (`quantity_on_hand` - `quantity_reserved`) STORED,
  `last_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `stock_balance`
--

INSERT INTO `stock_balance` (`id`, `company_id`, `item_id`, `warehouse_id`, `batch_id`, `quantity_on_hand`, `quantity_reserved`, `last_updated`) VALUES
(53, 1, 189, 1, NULL, 10.000, 0.000, '2026-02-03 04:58:02'),
(54, 1, 194, 1, NULL, 6.000, 0.000, '2026-02-03 04:58:02'),
(55, 1, 195, 1, NULL, 5.000, 0.000, '2026-02-03 04:58:02'),
(56, 1, 196, 1, NULL, 14.000, 0.000, '2026-02-03 04:58:02'),
(57, 1, 201, 1, NULL, 16.000, 0.000, '2026-02-03 04:58:02'),
(58, 1, 202, 1, NULL, 16.000, 0.000, '2026-02-03 04:58:02'),
(59, 1, 203, 1, NULL, 20.000, 0.000, '2026-02-03 04:58:02'),
(60, 1, 190, 1, NULL, 24.000, 0.000, '2026-02-03 04:58:02'),
(61, 1, 192, 1, NULL, 8.000, 0.000, '2026-02-03 04:58:02'),
(62, 1, 197, 1, NULL, 8.000, 0.000, '2026-02-03 04:58:02'),
(63, 1, 205, 1, NULL, 13.000, 0.000, '2026-02-03 04:58:02'),
(64, 1, 206, 1, NULL, 22.000, 0.000, '2026-02-03 04:58:02'),
(65, 1, 207, 1, NULL, 13.000, 0.000, '2026-02-03 04:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `stock_transactions`
--

CREATE TABLE `stock_transactions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `transaction_date` date NOT NULL,
  `transaction_type` varchar(20) NOT NULL,
  `reference_table` varchar(50) DEFAULT NULL,
  `reference_id` bigint(20) UNSIGNED DEFAULT NULL,
  `reference_number` varchar(100) DEFAULT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `quantity` decimal(12,3) NOT NULL,
  `unit_cost` decimal(12,2) DEFAULT NULL,
  `transaction_notes` text DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Triggers `stock_transactions`
--
DELIMITER $$
CREATE TRIGGER `trg_prevent_stock_transaction_update` BEFORE UPDATE ON `stock_transactions` FOR EACH ROW BEGIN
                SIGNAL SQLSTATE "45000"
                SET MESSAGE_TEXT = "Stock transactions are immutable and cannot be modified";
            END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `stock_transfers`
--

CREATE TABLE `stock_transfers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `transfer_number` varchar(100) NOT NULL,
  `from_warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `to_warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `transfer_date` date NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'DRAFT',
  `previous_status` varchar(20) DEFAULT NULL,
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `received_by` bigint(20) UNSIGNED DEFAULT NULL,
  `received_at` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `stock_transfers`
--

INSERT INTO `stock_transfers` (`id`, `company_id`, `transfer_number`, `from_warehouse_id`, `to_warehouse_id`, `transfer_date`, `status`, `previous_status`, `approved_by`, `approved_at`, `received_by`, `received_at`, `notes`, `created_by`, `created_at`, `updated_at`) VALUES
(8, 1, 'ST-2026-0001', 1, 2, '2026-01-31', 'draft', NULL, NULL, NULL, NULL, NULL, 'Stock transfer to branch', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(9, 1, 'ST-2026-0002', 1, 2, '2026-02-02', 'draft', NULL, NULL, NULL, NULL, NULL, 'Stock transfer to branch', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(10, 1, 'ST-2026-0003', 1, 2, '2026-01-31', 'draft', NULL, NULL, NULL, NULL, NULL, 'Stock transfer to branch', NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `stock_transfer_items`
--

CREATE TABLE `stock_transfer_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `transfer_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `batch_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity_transferred` decimal(12,3) NOT NULL,
  `quantity_received` decimal(12,3) NOT NULL DEFAULT 0.000,
  `unit_cost` decimal(12,2) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `stock_transfer_items`
--

INSERT INTO `stock_transfer_items` (`id`, `transfer_id`, `item_id`, `batch_id`, `quantity_transferred`, `quantity_received`, `unit_cost`, `notes`, `created_at`, `updated_at`) VALUES
(7, 8, 189, NULL, 5.000, 0.000, NULL, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(8, 9, 194, NULL, 3.000, 0.000, NULL, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(9, 10, 196, NULL, 5.000, 0.000, NULL, NULL, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `suppliers`
--

CREATE TABLE `suppliers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(50) NOT NULL,
  `name_en` varchar(255) NOT NULL,
  `name_bn` varchar(255) NOT NULL,
  `contact_person` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `country` varchar(100) NOT NULL DEFAULT 'Bangladesh',
  `payment_terms` varchar(100) DEFAULT NULL,
  `tax_id` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `suppliers`
--

INSERT INTO `suppliers` (`id`, `company_id`, `code`, `name_en`, `name_bn`, `contact_person`, `phone`, `email`, `address`, `city`, `country`, `payment_terms`, `tax_id`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 'SUP-001', 'Tech World Ltd', 'Tech World Ltd', 'John Smith', '01712345678', 'sales@techworld.com', NULL, NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(2, 1, 'SUP-002', 'Computer Zone', 'Computer Zone', 'Sarah Ahmed', '01823456789', 'info@computerzone.com', NULL, NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(3, 1, 'SUP-003', 'Office Mart', 'Office Mart', 'Mike Johnson', '01934567890', 'orders@officemart.com', NULL, NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(4, 1, 'SUP-004', 'Global Electronics', 'Global Electronics', 'Lisa Wong', '01845678901', 'trade@globalelec.com', NULL, NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(5, 1, 'SUP-005', 'Premium Supplies Co', 'Premium Supplies Co', 'David Lee', '01956789012', 'premium@supplies.com', NULL, NULL, 'Bangladesh', NULL, NULL, 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

-- --------------------------------------------------------

--
-- Table structure for table `supplier_invoices`
--

CREATE TABLE `supplier_invoices` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `invoice_number` varchar(100) NOT NULL,
  `grn_id` bigint(20) UNSIGNED NOT NULL,
  `po_id` bigint(20) UNSIGNED NOT NULL,
  `supplier_id` bigint(20) UNSIGNED NOT NULL,
  `invoice_date` date NOT NULL,
  `currency_code` char(3) NOT NULL DEFAULT 'BDT',
  `invoice_total` decimal(14,2) NOT NULL,
  `vat_total` decimal(14,2) NOT NULL,
  `payment_status` varchar(20) NOT NULL DEFAULT 'PENDING',
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `transaction_types`
--

CREATE TABLE `transaction_types` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `transaction_types`
--

INSERT INTO `transaction_types` (`id`, `code`, `description`, `created_at`, `updated_at`) VALUES
(1, 'OPENING', 'Opening Stock', NULL, NULL),
(2, 'PURCHASE', 'Purchase from Supplier', NULL, NULL),
(3, 'SALES', 'Sale to Customer', NULL, NULL),
(4, 'RETURN_IN', 'Return from Customer', NULL, NULL),
(5, 'RETURN_OUT', 'Return to Supplier', NULL, NULL),
(6, 'DAMAGE', 'Damaged Stock', NULL, NULL),
(7, 'LOSS', 'Stock Loss', NULL, NULL),
(8, 'ADJUSTMENT', 'Stock Adjustment', NULL, NULL),
(9, 'TRANSFER_IN', 'Transfer In (from another warehouse)', NULL, NULL),
(10, 'TRANSFER_OUT', 'Transfer Out (to another warehouse)', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `units_of_measure`
--

CREATE TABLE `units_of_measure` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(20) NOT NULL,
  `name_en` varchar(100) NOT NULL,
  `name_bn` varchar(100) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `units_of_measure`
--

INSERT INTO `units_of_measure` (`id`, `code`, `name_en`, `name_bn`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'PCS', 'Pieces', 'টুকরো', 1, NULL, NULL),
(2, 'KG', 'Kilogram', 'কিলোগ্রাম', 1, NULL, NULL),
(3, 'LITER', 'Liter', 'লিটার', 1, NULL, NULL),
(4, 'ML', 'Milliliter', 'মিলিলিটার', 1, NULL, NULL),
(5, 'BOX', 'Box', 'বাক্স', 1, NULL, NULL),
(6, 'DOZEN', 'Dozen', 'ডজন', 1, NULL, NULL),
(7, 'METER', 'Meter', 'মিটার', 1, NULL, NULL),
(8, 'CM', 'Centimeter', 'সেন্টিমিটার', 1, NULL, NULL),
(9, 'GRAM', 'Gram', 'গ্রাম', 1, NULL, NULL),
(10, 'PACK', 'Pack', 'প্যাকেট', 1, NULL, NULL),
(11, 'ROLL', 'Roll', 'রোল', 1, NULL, NULL),
(12, 'BUNDLE', 'Bundle', 'বান্ডেল', 1, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `company_id`, `name`, `email`, `phone`, `email_verified_at`, `password`, `is_active`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, NULL, 'Admin User', 'admin@example.com', NULL, NULL, '$2y$12$RVDWikA1TKwX1IElwnJNj.riiC3oXij64DtjC/lyTUQ0v5PVJmv2u', 1, NULL, '2026-02-02 04:57:03', '2026-02-02 04:57:03'),
(2, 1, 'System Administrator', 'sysadmin@company.com', '01700000001', NULL, '$2y$12$wjFs6kLyfSIOLe2ysxR4M.D9vSDBP3yiCXyxDsrSN9r9MaKkaTg5K', 1, NULL, '2026-02-02 07:35:47', '2026-02-02 07:35:47'),
(3, 1, 'Warehouse Manager - Main', 'warehouse.manager.1@company.com', '01700000002', NULL, '$2y$12$fflB7/LyC7Sdw6zZUbmNuOscZ212H4Wn92lZlK3SqCOUV8TrZ/dtm', 1, NULL, '2026-02-02 07:35:47', '2026-02-02 07:35:47'),
(4, 1, 'Warehouse Manager - Branch', 'warehouse.manager.2@company.com', '01700000003', NULL, '$2y$12$9Fz0OYUqo/n0Q/yORrhNOO386J1NCHfirZWUfFyXVO11TD/1Ca6M.', 1, NULL, '2026-02-02 07:35:48', '2026-02-02 07:35:48'),
(5, 1, 'Senior Warehouse Keeper', 'warehouse.manager.3@company.com', '01700000004', NULL, '$2y$12$3YTDsgNlWiUNJdDI6FgXPevyZmGECHaQIigTqLmMlpiX3bVw6htce', 1, NULL, '2026-02-02 07:35:48', '2026-02-02 07:35:48'),
(6, 1, 'Purchase Officer', 'purchase.officer.1@company.com', '01700000005', NULL, '$2y$12$tUxFMnV3/yUlcTu4U5LPue0eanME6neaUP5gPup7EQJli9IDJd1Ia', 1, NULL, '2026-02-02 07:35:48', '2026-02-02 07:35:48'),
(7, 1, 'Senior Purchase Officer', 'purchase.officer.2@company.com', '01700000006', NULL, '$2y$12$s7U5pz6dKXGDxiWBIWw5ueh01z7y3zk7nW0exFGS46I499QqyWdby', 1, NULL, '2026-02-02 07:35:48', '2026-02-02 07:35:48'),
(8, 1, 'Purchase Supervisor', 'purchase.officer.3@company.com', '01700000007', NULL, '$2y$12$GYbRav.w/qWhfMTKpl2lw.iPjuAMZX036AQ8GfzP93v2oJ1RIXVQu', 1, NULL, '2026-02-02 07:35:48', '2026-02-02 07:35:48'),
(9, 1, 'Purchase Coordinator', 'purchase.officer.4@company.com', '01700000008', NULL, '$2y$12$iGQmmvNBMCiq6.u2rLXCyuQndi/sp7LeAPel7aLP55DVtJDGHzPMO', 1, NULL, '2026-02-02 07:35:49', '2026-02-02 07:35:49'),
(10, 1, 'Sales Officer', 'sales.officer.1@company.com', '01700000009', NULL, '$2y$12$F17G0HOEMoIrlE.WJEtd1.r7u8627wbgvzefCcUAc.pRVvX.2k/C.', 1, NULL, '2026-02-02 07:35:49', '2026-02-02 07:35:49'),
(11, 1, 'Senior Sales Officer', 'sales.officer.2@company.com', '01700000010', NULL, '$2y$12$GWI.9BzcxgngIRfs7QuDv.5zLVyyWlSlSkIVYMNwP0toqJtypGEse', 1, NULL, '2026-02-02 07:35:49', '2026-02-02 07:35:49'),
(12, 1, 'Sales Supervisor', 'sales.officer.3@company.com', '01700000011', NULL, '$2y$12$OoZqcKhhyRheZo80LA9vH./6cHICMLuCfeqAG4KnuiMw2ye20.UNu', 1, NULL, '2026-02-02 07:35:49', '2026-02-02 07:35:49'),
(13, 1, 'Sales Executive', 'sales.officer.4@company.com', '01700000012', NULL, '$2y$12$HzxLq6nTd7nm4jeR6qpYk.pTEkdymKywGhhHWINvB708eaTvjtl46', 1, NULL, '2026-02-02 07:35:49', '2026-02-02 07:35:49'),
(14, 1, 'Stock Officer', 'stock.officer.1@company.com', '01700000013', NULL, '$2y$12$.lqR9bZ76Vb4mZSuY9MTH.XktkwFUuJ1ABQUcK7UEhigBdPFTiUMa', 1, NULL, '2026-02-02 07:35:50', '2026-02-02 07:35:50'),
(15, 1, 'Senior Stock Officer', 'stock.officer.2@company.com', '01700000014', NULL, '$2y$12$4.BUiRsS0HMl5I59DIf5A.GxxnvE5oVyCTLXNJ8JlKJlYedo27zCa', 1, NULL, '2026-02-02 07:35:50', '2026-02-02 07:35:50'),
(16, 1, 'Stock Auditor', 'stock.officer.3@company.com', '01700000015', NULL, '$2y$12$bre1tXDzM3bPjxwCqX3VWeR90jJeVIJ4IweAOk3IbuCp2ICYpGno2', 1, NULL, '2026-02-02 07:35:50', '2026-02-02 07:35:50'),
(17, 1, 'Stock Controller', 'stock.officer.4@company.com', '01700000016', NULL, '$2y$12$NYKdaJnpnmu2C7Dw9aFbOOtvl.h5R0o9m0mYKv2tQA1rT3PKeFxLq', 1, NULL, '2026-02-02 07:35:50', '2026-02-02 07:35:50'),
(18, 1, 'Accounts Officer', 'accounts.officer.1@company.com', '01700000017', NULL, '$2y$12$hXWjaTtyZipbfIcKptUGcusTY14JG6BdKXZj.FJ6YUzLo8WY.X/zS', 1, NULL, '2026-02-02 07:35:51', '2026-02-02 07:35:51'),
(19, 1, 'Senior Accounts Officer', 'accounts.officer.2@company.com', '01700000018', NULL, '$2y$12$7i.fIIRj49xdPq98Ko6zwOmn2NBLxm.XTT1PYTTMzrRNvPRMtQYfi', 1, NULL, '2026-02-02 07:35:51', '2026-02-02 07:35:51'),
(20, 1, 'Finance Coordinator', 'accounts.officer.3@company.com', '01700000019', NULL, '$2y$12$NXOcJNi845nrYAiDDT.gm.xmwP18RLAIMGbSaQm9IWqVU/TGEZGRy', 1, NULL, '2026-02-02 07:35:51', '2026-02-02 07:35:51'),
(21, 1, 'Report Officer', 'report.officer.1@company.com', '01700000020', NULL, '$2y$12$cQvZJRf4dX1df2j7kfOqaegi7Uw3MSYZHsQKkhlenlfF/HdC4EYLW', 1, NULL, '2026-02-02 07:35:51', '2026-02-02 07:35:51'),
(22, 1, 'Analytics Officer', 'report.officer.2@company.com', '01700000021', NULL, '$2y$12$LDYzQJYI/414bQleFWnuI.gVixOe07GdbVfs5TGnPzZ83yw3DEJT2', 1, NULL, '2026-02-02 07:35:51', '2026-02-02 07:35:51'),
(23, 1, 'Business Analyst', 'report.officer.3@company.com', '01700000022', NULL, '$2y$12$mMJVMMHmxGmtUXQ9bnO7aOGTiuiXMJ/kCNmYwpx.WWAMi1DXS3tOW', 1, NULL, '2026-02-02 07:35:52', '2026-02-02 07:35:52'),
(24, 1, 'Delivery Officer', 'delivery.officer.1@company.com', '01700000023', NULL, '$2y$12$soNPYotnjFBcm.btAIiXt.s76L5TVoPVvJ0/krtd56cnOBt41oweq', 1, NULL, '2026-02-02 07:35:52', '2026-02-02 07:35:52'),
(25, 1, 'Logistics Coordinator', 'delivery.officer.2@company.com', '01700000024', NULL, '$2y$12$6lfv/XXf41daxc8TaCyMCeGBGnIItzLDKdHA7kijfLnv3t5phfRrm', 1, NULL, '2026-02-02 07:35:52', '2026-02-02 07:35:52'),
(26, 1, 'GRN Officer', 'grn.officer.1@company.com', '01700000025', NULL, '$2y$12$oknSMp9NUhdHuDlih2mzD.ah9eGkWzVKsex2LhF5RUlK1nFuT3DX6', 1, NULL, '2026-02-02 07:35:52', '2026-02-02 07:35:52'),
(27, 1, 'Receiving Supervisor', 'grn.officer.2@company.com', '01700000026', NULL, '$2y$12$HiuufDKbECtnOiGKD/D9POFPAeuLa4RoABuaPWjrVepqCSPCjcar2', 1, NULL, '2026-02-02 07:35:52', '2026-02-02 07:35:52');

-- --------------------------------------------------------

--
-- Table structure for table `user_roles`
--

CREATE TABLE `user_roles` (
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `role_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_roles`
--

INSERT INTO `user_roles` (`user_id`, `role_id`) VALUES
(1, 1),
(2, 1),
(3, 2),
(4, 2),
(5, 2),
(6, 3),
(7, 3),
(8, 3),
(9, 3),
(10, 4),
(11, 4),
(12, 4),
(13, 4),
(14, 5),
(15, 5),
(16, 5),
(17, 5),
(18, 6),
(19, 6),
(20, 6),
(21, 7),
(22, 7),
(23, 7),
(24, 8),
(25, 8),
(26, 9),
(27, 9);

-- --------------------------------------------------------

--
-- Table structure for table `user_warehouses`
--

CREATE TABLE `user_warehouses` (
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `warehouse_id` bigint(20) UNSIGNED NOT NULL,
  `is_default` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_warehouses`
--

INSERT INTO `user_warehouses` (`user_id`, `warehouse_id`, `is_default`) VALUES
(1, 2, 0),
(1, 1, 1),
(2, 2, 0),
(2, 1, 1),
(3, 2, 0),
(3, 1, 1),
(4, 2, 0),
(4, 1, 1),
(5, 2, 0),
(5, 1, 1),
(6, 2, 0),
(6, 1, 1),
(7, 2, 0),
(7, 1, 1),
(8, 2, 0),
(8, 1, 1),
(9, 2, 0),
(9, 1, 1),
(10, 2, 0),
(10, 1, 1),
(11, 2, 0),
(11, 1, 1),
(12, 2, 0),
(12, 1, 1),
(13, 2, 0),
(13, 1, 1),
(14, 2, 0),
(14, 1, 1),
(15, 2, 0),
(15, 1, 1),
(16, 2, 0),
(16, 1, 1),
(17, 2, 0),
(17, 1, 1),
(18, 2, 0),
(18, 1, 1),
(19, 2, 0),
(19, 1, 1),
(20, 2, 0),
(20, 1, 1),
(21, 2, 0),
(21, 1, 1),
(22, 2, 0),
(22, 1, 1),
(23, 2, 0),
(23, 1, 1),
(24, 2, 0),
(24, 1, 1),
(25, 2, 0),
(25, 1, 1),
(26, 2, 0),
(26, 1, 1),
(27, 2, 0),
(27, 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `vat_rates`
--

CREATE TABLE `vat_rates` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `rate` decimal(5,2) NOT NULL,
  `rate_name` varchar(100) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `vat_rates`
--

INSERT INTO `vat_rates` (`id`, `rate`, `rate_name`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 0.00, 'Zero Rated', 1, NULL, NULL),
(2, 5.00, 'Reduced Rate (5%)', 1, NULL, NULL),
(3, 15.00, 'Standard Rate (15%)', 1, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `warehouses`
--

CREATE TABLE `warehouses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `company_id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(50) NOT NULL,
  `name_en` varchar(255) NOT NULL,
  `name_bn` varchar(255) NOT NULL,
  `location` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `warehouses`
--

INSERT INTO `warehouses` (`id`, `company_id`, `code`, `name_en`, `name_bn`, `location`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 'WH-MAIN', 'Main Warehouse', 'প্রধান গোডাউন', 'Dhaka, Bangladesh', 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(2, 1, 'WH-CTG', 'Chittagong Warehouse', 'চট্টগ্রাম গোডাউন', 'Chittagong, Bangladesh', 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02'),
(3, 1, 'WH-SYL', 'Sylhet Warehouse', 'সিলেট গোডাউন', 'Sylhet, Bangladesh', 1, '2026-02-02 22:58:02', '2026-02-02 22:58:02');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `audit_logs`
--
ALTER TABLE `audit_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `audit_logs_user_id_foreign` (`user_id`),
  ADD KEY `audit_logs_company_id_index` (`company_id`),
  ADD KEY `audit_logs_company_id_user_id_action_timestamp_index` (`company_id`,`user_id`,`action_timestamp`),
  ADD KEY `audit_logs_company_id_table_name_record_id_index` (`company_id`,`table_name`,`record_id`),
  ADD KEY `audit_logs_action_timestamp_index` (`action_timestamp`);

--
-- Indexes for table `batches`
--
ALTER TABLE `batches`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `batches_company_id_item_id_batch_number_unique` (`company_id`,`item_id`,`batch_number`),
  ADD KEY `batches_item_id_foreign` (`item_id`),
  ADD KEY `batches_supplier_id_foreign` (`supplier_id`),
  ADD KEY `batches_exp_date_index` (`exp_date`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `companies`
--
ALTER TABLE `companies`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `companies_code_unique` (`code`),
  ADD KEY `companies_is_active_index` (`is_active`);

--
-- Indexes for table `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `customers_company_id_code_unique` (`company_id`,`code`),
  ADD KEY `customers_is_active_index` (`is_active`);

--
-- Indexes for table `delivery_notes`
--
ALTER TABLE `delivery_notes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `delivery_notes_company_id_dn_number_unique` (`company_id`,`dn_number`),
  ADD KEY `delivery_notes_warehouse_id_foreign` (`warehouse_id`),
  ADD KEY `delivery_notes_delivered_by_foreign` (`delivered_by`),
  ADD KEY `delivery_notes_approved_by_foreign` (`approved_by`),
  ADD KEY `delivery_notes_so_id_index` (`so_id`),
  ADD KEY `delivery_notes_delivery_date_index` (`delivery_date`);

--
-- Indexes for table `delivery_note_items`
--
ALTER TABLE `delivery_note_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `delivery_note_items_dn_id_index` (`dn_id`),
  ADD KEY `delivery_note_items_so_item_id_index` (`so_item_id`),
  ADD KEY `delivery_note_items_item_id_index` (`item_id`),
  ADD KEY `delivery_note_items_batch_id_index` (`batch_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `goods_receive_notes`
--
ALTER TABLE `goods_receive_notes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `goods_receive_notes_company_id_grn_number_unique` (`company_id`,`grn_number`),
  ADD KEY `goods_receive_notes_warehouse_id_foreign` (`warehouse_id`),
  ADD KEY `goods_receive_notes_received_by_foreign` (`received_by`),
  ADD KEY `goods_receive_notes_approved_by_foreign` (`approved_by`),
  ADD KEY `goods_receive_notes_po_id_index` (`po_id`),
  ADD KEY `goods_receive_notes_supplier_id_index` (`supplier_id`),
  ADD KEY `goods_receive_notes_received_date_index` (`received_date`);

--
-- Indexes for table `grn_items`
--
ALTER TABLE `grn_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `grn_items_grn_id_index` (`grn_id`),
  ADD KEY `grn_items_po_item_id_index` (`po_item_id`),
  ADD KEY `grn_items_item_id_index` (`item_id`),
  ADD KEY `grn_items_batch_id_index` (`batch_id`);

--
-- Indexes for table `items`
--
ALTER TABLE `items`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `items_company_id_sku_unique` (`company_id`,`sku`),
  ADD KEY `items_category_id_foreign` (`category_id`),
  ADD KEY `items_uom_id_foreign` (`uom_id`),
  ADD KEY `items_vat_rate_id_foreign` (`vat_rate_id`),
  ADD KEY `items_created_by_foreign` (`created_by`),
  ADD KEY `items_is_active_index` (`is_active`),
  ADD KEY `items_barcode_index` (`barcode`);

--
-- Indexes for table `item_categories`
--
ALTER TABLE `item_categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `item_categories_company_id_name_en_name_bn_unique` (`company_id`,`name_en`,`name_bn`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `permissions`
--
ALTER TABLE `permissions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `permissions_module_action_unique` (`module`,`action`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indexes for table `purchase_orders`
--
ALTER TABLE `purchase_orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `purchase_orders_company_id_po_number_unique` (`company_id`,`po_number`),
  ADD KEY `purchase_orders_warehouse_id_foreign` (`warehouse_id`),
  ADD KEY `purchase_orders_created_by_foreign` (`created_by`),
  ADD KEY `purchase_orders_supplier_id_index` (`supplier_id`),
  ADD KEY `purchase_orders_status_index` (`status`),
  ADD KEY `purchase_orders_po_date_index` (`po_date`);

--
-- Indexes for table `purchase_order_items`
--
ALTER TABLE `purchase_order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `purchase_order_items_vat_rate_id_foreign` (`vat_rate_id`),
  ADD KEY `purchase_order_items_po_id_index` (`po_id`),
  ADD KEY `purchase_order_items_item_id_index` (`item_id`);

--
-- Indexes for table `purchase_returns`
--
ALTER TABLE `purchase_returns`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `purchase_returns_company_id_return_number_unique` (`company_id`,`return_number`),
  ADD KEY `purchase_returns_created_by_foreign` (`created_by`),
  ADD KEY `purchase_returns_grn_id_index` (`grn_id`),
  ADD KEY `purchase_returns_return_date_index` (`return_date`);

--
-- Indexes for table `purchase_return_items`
--
ALTER TABLE `purchase_return_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `purchase_return_items_batch_id_foreign` (`batch_id`),
  ADD KEY `purchase_return_items_return_id_index` (`return_id`),
  ADD KEY `purchase_return_items_item_id_index` (`item_id`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `roles_company_id_name_unique` (`company_id`,`name`);

--
-- Indexes for table `role_permissions`
--
ALTER TABLE `role_permissions`
  ADD PRIMARY KEY (`role_id`,`permission_id`),
  ADD KEY `role_permissions_permission_id_index` (`permission_id`);

--
-- Indexes for table `sales_invoices`
--
ALTER TABLE `sales_invoices`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sales_invoices_company_id_si_number_unique` (`company_id`,`si_number`),
  ADD KEY `sales_invoices_dn_id_foreign` (`dn_id`),
  ADD KEY `sales_invoices_so_id_foreign` (`so_id`),
  ADD KEY `sales_invoices_warehouse_id_foreign` (`warehouse_id`),
  ADD KEY `sales_invoices_approved_by_foreign` (`approved_by`),
  ADD KEY `sales_invoices_customer_id_index` (`customer_id`),
  ADD KEY `sales_invoices_invoice_date_index` (`invoice_date`),
  ADD KEY `sales_invoices_payment_status_index` (`payment_status`);

--
-- Indexes for table `sales_orders`
--
ALTER TABLE `sales_orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sales_orders_company_id_so_number_unique` (`company_id`,`so_number`),
  ADD KEY `sales_orders_warehouse_id_foreign` (`warehouse_id`),
  ADD KEY `sales_orders_created_by_foreign` (`created_by`),
  ADD KEY `sales_orders_customer_id_index` (`customer_id`),
  ADD KEY `sales_orders_status_index` (`status`),
  ADD KEY `sales_orders_so_date_index` (`so_date`);

--
-- Indexes for table `sales_order_items`
--
ALTER TABLE `sales_order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sales_order_items_vat_rate_id_foreign` (`vat_rate_id`),
  ADD KEY `sales_order_items_so_id_index` (`so_id`),
  ADD KEY `sales_order_items_item_id_index` (`item_id`);

--
-- Indexes for table `sales_returns`
--
ALTER TABLE `sales_returns`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sales_returns_company_id_return_number_unique` (`company_id`,`return_number`),
  ADD KEY `sales_returns_created_by_foreign` (`created_by`),
  ADD KEY `sales_returns_dn_id_index` (`dn_id`),
  ADD KEY `sales_returns_return_date_index` (`return_date`);

--
-- Indexes for table `sales_return_items`
--
ALTER TABLE `sales_return_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sales_return_items_batch_id_foreign` (`batch_id`),
  ADD KEY `sales_return_items_return_id_index` (`return_id`),
  ADD KEY `sales_return_items_item_id_index` (`item_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `status_types`
--
ALTER TABLE `status_types`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `status_types_module_status_code_unique` (`module`,`status_code`);

--
-- Indexes for table `stock_adjustments`
--
ALTER TABLE `stock_adjustments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `stock_adjustments_company_id_adjustment_number_unique` (`company_id`,`adjustment_number`),
  ADD KEY `stock_adjustments_approved_by_foreign` (`approved_by`),
  ADD KEY `stock_adjustments_created_by_foreign` (`created_by`),
  ADD KEY `stock_adjustments_warehouse_id_index` (`warehouse_id`),
  ADD KEY `stock_adjustments_status_index` (`status`),
  ADD KEY `stock_adjustments_approved_at_index` (`approved_at`);

--
-- Indexes for table `stock_adjustment_items`
--
ALTER TABLE `stock_adjustment_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `stock_adjustment_items_batch_id_foreign` (`batch_id`),
  ADD KEY `stock_adjustment_items_adjustment_id_index` (`adjustment_id`),
  ADD KEY `stock_adjustment_items_item_id_index` (`item_id`);

--
-- Indexes for table `stock_balance`
--
ALTER TABLE `stock_balance`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `stock_balance_company_id_item_id_warehouse_id_batch_key_unique` (`company_id`,`item_id`,`warehouse_id`,`batch_key`),
  ADD KEY `stock_balance_company_id_index` (`company_id`),
  ADD KEY `stock_balance_item_id_index` (`item_id`),
  ADD KEY `stock_balance_warehouse_id_index` (`warehouse_id`),
  ADD KEY `stock_balance_batch_id_index` (`batch_id`);

--
-- Indexes for table `stock_transactions`
--
ALTER TABLE `stock_transactions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `stock_transactions_item_id_foreign` (`item_id`),
  ADD KEY `stock_transactions_warehouse_id_foreign` (`warehouse_id`),
  ADD KEY `stock_transactions_created_by_foreign` (`created_by`),
  ADD KEY `stock_transactions_company_id_index` (`company_id`),
  ADD KEY `stock_transactions_company_id_item_id_warehouse_id_index` (`company_id`,`item_id`,`warehouse_id`),
  ADD KEY `stock_transactions_transaction_date_index` (`transaction_date`),
  ADD KEY `stock_transactions_transaction_type_index` (`transaction_type`),
  ADD KEY `stock_transactions_batch_id_index` (`batch_id`),
  ADD KEY `stock_transactions_reference_table_index` (`reference_table`),
  ADD KEY `stock_transactions_created_at_index` (`created_at`),
  ADD KEY `idx_fifo` (`company_id`,`item_id`,`warehouse_id`,`transaction_date`,`id`);

--
-- Indexes for table `stock_transfers`
--
ALTER TABLE `stock_transfers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `stock_transfers_company_id_transfer_number_unique` (`company_id`,`transfer_number`),
  ADD KEY `stock_transfers_approved_by_foreign` (`approved_by`),
  ADD KEY `stock_transfers_received_by_foreign` (`received_by`),
  ADD KEY `stock_transfers_created_by_foreign` (`created_by`),
  ADD KEY `stock_transfers_from_warehouse_id_index` (`from_warehouse_id`),
  ADD KEY `stock_transfers_to_warehouse_id_index` (`to_warehouse_id`),
  ADD KEY `stock_transfers_status_index` (`status`),
  ADD KEY `stock_transfers_transfer_date_index` (`transfer_date`);

--
-- Indexes for table `stock_transfer_items`
--
ALTER TABLE `stock_transfer_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `stock_transfer_items_transfer_id_index` (`transfer_id`),
  ADD KEY `stock_transfer_items_item_id_index` (`item_id`),
  ADD KEY `stock_transfer_items_batch_id_index` (`batch_id`);

--
-- Indexes for table `suppliers`
--
ALTER TABLE `suppliers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `suppliers_company_id_code_unique` (`company_id`,`code`),
  ADD KEY `suppliers_is_active_index` (`is_active`);

--
-- Indexes for table `supplier_invoices`
--
ALTER TABLE `supplier_invoices`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `supplier_invoices_company_id_invoice_number_unique` (`company_id`,`invoice_number`),
  ADD KEY `supplier_invoices_grn_id_foreign` (`grn_id`),
  ADD KEY `supplier_invoices_po_id_foreign` (`po_id`),
  ADD KEY `supplier_invoices_approved_by_foreign` (`approved_by`),
  ADD KEY `supplier_invoices_supplier_id_index` (`supplier_id`),
  ADD KEY `supplier_invoices_invoice_date_index` (`invoice_date`),
  ADD KEY `supplier_invoices_payment_status_index` (`payment_status`);

--
-- Indexes for table `transaction_types`
--
ALTER TABLE `transaction_types`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `transaction_types_code_unique` (`code`);

--
-- Indexes for table `units_of_measure`
--
ALTER TABLE `units_of_measure`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `units_of_measure_code_unique` (`code`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD KEY `users_company_id_foreign` (`company_id`);

--
-- Indexes for table `user_roles`
--
ALTER TABLE `user_roles`
  ADD PRIMARY KEY (`user_id`,`role_id`),
  ADD KEY `user_roles_role_id_index` (`role_id`);

--
-- Indexes for table `user_warehouses`
--
ALTER TABLE `user_warehouses`
  ADD PRIMARY KEY (`user_id`,`warehouse_id`),
  ADD KEY `user_warehouses_warehouse_id_index` (`warehouse_id`),
  ADD KEY `user_warehouses_user_id_is_default_index` (`user_id`,`is_default`);

--
-- Indexes for table `vat_rates`
--
ALTER TABLE `vat_rates`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `vat_rates_rate_unique` (`rate`);

--
-- Indexes for table `warehouses`
--
ALTER TABLE `warehouses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `warehouses_company_id_code_unique` (`company_id`,`code`),
  ADD KEY `warehouses_is_active_index` (`is_active`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `audit_logs`
--
ALTER TABLE `audit_logs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `batches`
--
ALTER TABLE `batches`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `companies`
--
ALTER TABLE `companies`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `delivery_notes`
--
ALTER TABLE `delivery_notes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `delivery_note_items`
--
ALTER TABLE `delivery_note_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `goods_receive_notes`
--
ALTER TABLE `goods_receive_notes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `grn_items`
--
ALTER TABLE `grn_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=79;

--
-- AUTO_INCREMENT for table `items`
--
ALTER TABLE `items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=208;

--
-- AUTO_INCREMENT for table `item_categories`
--
ALTER TABLE `item_categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=45;

--
-- AUTO_INCREMENT for table `permissions`
--
ALTER TABLE `permissions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `purchase_orders`
--
ALTER TABLE `purchase_orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=63;

--
-- AUTO_INCREMENT for table `purchase_order_items`
--
ALTER TABLE `purchase_order_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=141;

--
-- AUTO_INCREMENT for table `purchase_returns`
--
ALTER TABLE `purchase_returns`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `purchase_return_items`
--
ALTER TABLE `purchase_return_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `sales_invoices`
--
ALTER TABLE `sales_invoices`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `sales_orders`
--
ALTER TABLE `sales_orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT for table `sales_order_items`
--
ALTER TABLE `sales_order_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT for table `sales_returns`
--
ALTER TABLE `sales_returns`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `sales_return_items`
--
ALTER TABLE `sales_return_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `status_types`
--
ALTER TABLE `status_types`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `stock_adjustments`
--
ALTER TABLE `stock_adjustments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `stock_adjustment_items`
--
ALTER TABLE `stock_adjustment_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `stock_balance`
--
ALTER TABLE `stock_balance`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=66;

--
-- AUTO_INCREMENT for table `stock_transactions`
--
ALTER TABLE `stock_transactions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `stock_transfers`
--
ALTER TABLE `stock_transfers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `stock_transfer_items`
--
ALTER TABLE `stock_transfer_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `suppliers`
--
ALTER TABLE `suppliers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `supplier_invoices`
--
ALTER TABLE `supplier_invoices`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `transaction_types`
--
ALTER TABLE `transaction_types`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `units_of_measure`
--
ALTER TABLE `units_of_measure`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT for table `vat_rates`
--
ALTER TABLE `vat_rates`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `warehouses`
--
ALTER TABLE `warehouses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `audit_logs`
--
ALTER TABLE `audit_logs`
  ADD CONSTRAINT `audit_logs_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `audit_logs_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `batches`
--
ALTER TABLE `batches`
  ADD CONSTRAINT `batches_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `batches_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `batches_supplier_id_foreign` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `customers`
--
ALTER TABLE `customers`
  ADD CONSTRAINT `customers_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `delivery_notes`
--
ALTER TABLE `delivery_notes`
  ADD CONSTRAINT `delivery_notes_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `delivery_notes_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `delivery_notes_delivered_by_foreign` FOREIGN KEY (`delivered_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `delivery_notes_so_id_foreign` FOREIGN KEY (`so_id`) REFERENCES `sales_orders` (`id`),
  ADD CONSTRAINT `delivery_notes_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`);

--
-- Constraints for table `delivery_note_items`
--
ALTER TABLE `delivery_note_items`
  ADD CONSTRAINT `delivery_note_items_batch_id_foreign` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `delivery_note_items_dn_id_foreign` FOREIGN KEY (`dn_id`) REFERENCES `delivery_notes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `delivery_note_items_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`),
  ADD CONSTRAINT `delivery_note_items_so_item_id_foreign` FOREIGN KEY (`so_item_id`) REFERENCES `sales_order_items` (`id`);

--
-- Constraints for table `goods_receive_notes`
--
ALTER TABLE `goods_receive_notes`
  ADD CONSTRAINT `goods_receive_notes_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `goods_receive_notes_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `goods_receive_notes_po_id_foreign` FOREIGN KEY (`po_id`) REFERENCES `purchase_orders` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `goods_receive_notes_received_by_foreign` FOREIGN KEY (`received_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `goods_receive_notes_supplier_id_foreign` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`),
  ADD CONSTRAINT `goods_receive_notes_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`);

--
-- Constraints for table `grn_items`
--
ALTER TABLE `grn_items`
  ADD CONSTRAINT `grn_items_batch_id_foreign` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `grn_items_grn_id_foreign` FOREIGN KEY (`grn_id`) REFERENCES `goods_receive_notes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `grn_items_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`),
  ADD CONSTRAINT `grn_items_po_item_id_foreign` FOREIGN KEY (`po_item_id`) REFERENCES `purchase_order_items` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `items`
--
ALTER TABLE `items`
  ADD CONSTRAINT `items_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `item_categories` (`id`),
  ADD CONSTRAINT `items_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `items_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `items_uom_id_foreign` FOREIGN KEY (`uom_id`) REFERENCES `units_of_measure` (`id`),
  ADD CONSTRAINT `items_vat_rate_id_foreign` FOREIGN KEY (`vat_rate_id`) REFERENCES `vat_rates` (`id`);

--
-- Constraints for table `item_categories`
--
ALTER TABLE `item_categories`
  ADD CONSTRAINT `item_categories_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `purchase_orders`
--
ALTER TABLE `purchase_orders`
  ADD CONSTRAINT `purchase_orders_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `purchase_orders_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `purchase_orders_supplier_id_foreign` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`),
  ADD CONSTRAINT `purchase_orders_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`);

--
-- Constraints for table `purchase_order_items`
--
ALTER TABLE `purchase_order_items`
  ADD CONSTRAINT `purchase_order_items_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`),
  ADD CONSTRAINT `purchase_order_items_po_id_foreign` FOREIGN KEY (`po_id`) REFERENCES `purchase_orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `purchase_order_items_vat_rate_id_foreign` FOREIGN KEY (`vat_rate_id`) REFERENCES `vat_rates` (`id`);

--
-- Constraints for table `purchase_returns`
--
ALTER TABLE `purchase_returns`
  ADD CONSTRAINT `purchase_returns_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `purchase_returns_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `purchase_returns_grn_id_foreign` FOREIGN KEY (`grn_id`) REFERENCES `goods_receive_notes` (`id`);

--
-- Constraints for table `purchase_return_items`
--
ALTER TABLE `purchase_return_items`
  ADD CONSTRAINT `purchase_return_items_batch_id_foreign` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `purchase_return_items_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`),
  ADD CONSTRAINT `purchase_return_items_return_id_foreign` FOREIGN KEY (`return_id`) REFERENCES `purchase_returns` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `roles`
--
ALTER TABLE `roles`
  ADD CONSTRAINT `roles_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `role_permissions`
--
ALTER TABLE `role_permissions`
  ADD CONSTRAINT `role_permissions_permission_id_foreign` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `role_permissions_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `sales_invoices`
--
ALTER TABLE `sales_invoices`
  ADD CONSTRAINT `sales_invoices_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `sales_invoices_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sales_invoices_customer_id_foreign` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `sales_invoices_dn_id_foreign` FOREIGN KEY (`dn_id`) REFERENCES `delivery_notes` (`id`),
  ADD CONSTRAINT `sales_invoices_so_id_foreign` FOREIGN KEY (`so_id`) REFERENCES `sales_orders` (`id`),
  ADD CONSTRAINT `sales_invoices_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`);

--
-- Constraints for table `sales_orders`
--
ALTER TABLE `sales_orders`
  ADD CONSTRAINT `sales_orders_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sales_orders_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `sales_orders_customer_id_foreign` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `sales_orders_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`);

--
-- Constraints for table `sales_order_items`
--
ALTER TABLE `sales_order_items`
  ADD CONSTRAINT `sales_order_items_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`),
  ADD CONSTRAINT `sales_order_items_so_id_foreign` FOREIGN KEY (`so_id`) REFERENCES `sales_orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sales_order_items_vat_rate_id_foreign` FOREIGN KEY (`vat_rate_id`) REFERENCES `vat_rates` (`id`);

--
-- Constraints for table `sales_returns`
--
ALTER TABLE `sales_returns`
  ADD CONSTRAINT `sales_returns_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sales_returns_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `sales_returns_dn_id_foreign` FOREIGN KEY (`dn_id`) REFERENCES `delivery_notes` (`id`);

--
-- Constraints for table `sales_return_items`
--
ALTER TABLE `sales_return_items`
  ADD CONSTRAINT `sales_return_items_batch_id_foreign` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `sales_return_items_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`),
  ADD CONSTRAINT `sales_return_items_return_id_foreign` FOREIGN KEY (`return_id`) REFERENCES `sales_returns` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `stock_adjustments`
--
ALTER TABLE `stock_adjustments`
  ADD CONSTRAINT `stock_adjustments_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_adjustments_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `stock_adjustments_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_adjustments_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`);

--
-- Constraints for table `stock_adjustment_items`
--
ALTER TABLE `stock_adjustment_items`
  ADD CONSTRAINT `stock_adjustment_items_adjustment_id_foreign` FOREIGN KEY (`adjustment_id`) REFERENCES `stock_adjustments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `stock_adjustment_items_batch_id_foreign` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_adjustment_items_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`);

--
-- Constraints for table `stock_balance`
--
ALTER TABLE `stock_balance`
  ADD CONSTRAINT `stock_balance_batch_id_foreign` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `stock_balance_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `stock_balance_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `stock_balance_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `stock_transactions`
--
ALTER TABLE `stock_transactions`
  ADD CONSTRAINT `stock_transactions_batch_id_foreign` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_transactions_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `stock_transactions_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_transactions_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`),
  ADD CONSTRAINT `stock_transactions_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`);

--
-- Constraints for table `stock_transfers`
--
ALTER TABLE `stock_transfers`
  ADD CONSTRAINT `stock_transfers_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_transfers_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `stock_transfers_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_transfers_from_warehouse_id_foreign` FOREIGN KEY (`from_warehouse_id`) REFERENCES `warehouses` (`id`),
  ADD CONSTRAINT `stock_transfers_received_by_foreign` FOREIGN KEY (`received_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_transfers_to_warehouse_id_foreign` FOREIGN KEY (`to_warehouse_id`) REFERENCES `warehouses` (`id`);

--
-- Constraints for table `stock_transfer_items`
--
ALTER TABLE `stock_transfer_items`
  ADD CONSTRAINT `stock_transfer_items_batch_id_foreign` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `stock_transfer_items_item_id_foreign` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`),
  ADD CONSTRAINT `stock_transfer_items_transfer_id_foreign` FOREIGN KEY (`transfer_id`) REFERENCES `stock_transfers` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `suppliers`
--
ALTER TABLE `suppliers`
  ADD CONSTRAINT `suppliers_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `supplier_invoices`
--
ALTER TABLE `supplier_invoices`
  ADD CONSTRAINT `supplier_invoices_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `supplier_invoices_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `supplier_invoices_grn_id_foreign` FOREIGN KEY (`grn_id`) REFERENCES `goods_receive_notes` (`id`),
  ADD CONSTRAINT `supplier_invoices_po_id_foreign` FOREIGN KEY (`po_id`) REFERENCES `purchase_orders` (`id`),
  ADD CONSTRAINT `supplier_invoices_supplier_id_foreign` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`);

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`);

--
-- Constraints for table `user_roles`
--
ALTER TABLE `user_roles`
  ADD CONSTRAINT `user_roles_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_roles_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_warehouses`
--
ALTER TABLE `user_warehouses`
  ADD CONSTRAINT `user_warehouses_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_warehouses_warehouse_id_foreign` FOREIGN KEY (`warehouse_id`) REFERENCES `warehouses` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `warehouses`
--
ALTER TABLE `warehouses`
  ADD CONSTRAINT `warehouses_company_id_foreign` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
