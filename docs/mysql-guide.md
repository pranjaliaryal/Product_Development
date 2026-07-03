# MySQL CLI Guide for Debugging

This guide explains how to inspect and modify the PraSouls database directly from the terminal, useful for verifying data without running the backend.

## Connecting to MySQL

```bash
# Connect with password
mysql -u root -p

# Connect without password (if root has no password set)
mysql -u root --skip-password
```

## Selecting the Database

```sql
USE prasouls;
```

## Viewing Tables

```sql
-- List all tables
SHOW TABLES;

-- View table structure
DESCRIBE admin_users;
DESCRIBE solutions;
DESCRIBE projects;
DESCRIBE inquiries;
```

## Querying Data

### Admin Users

```sql
-- List all admin users
SELECT id, username, created_at FROM admin_users;
```

> Passwords are bcrypt-hashed — you cannot read them in plain text.

### Solutions

```sql
-- List all solutions
SELECT id, icon, title, description FROM solutions;

-- View a specific solution with full details
SELECT * FROM solutions WHERE id = 1;

-- Count solutions
SELECT COUNT(*) AS total_solutions FROM solutions;
```

### Projects

```sql
-- List all projects with their solution category
SELECT p.id, p.title, p.client_name, p.status, s.title AS category
FROM projects p
JOIN solutions s ON p.solution_id = s.id
ORDER BY s.title, p.id;

-- List projects for a specific solution
SELECT id, title, client_name, status FROM projects WHERE solution_id = 1;

-- Count projects per solution
SELECT s.title, COUNT(p.id) AS project_count
FROM solutions s
LEFT JOIN projects p ON s.id = p.solution_id
GROUP BY s.id, s.title;
```

### Inquiries

```sql
-- List all inquiries (newest first)
SELECT id, name, email, company_name, viewed, submitted_at
FROM inquiries
ORDER BY submitted_at DESC;

-- Show only unviewed inquiries
SELECT id, name, email, job_details FROM inquiries WHERE viewed = 0;

-- Show only viewed inquiries
SELECT id, name, email, job_details FROM inquiries WHERE viewed = 1;

-- Count viewed vs unviewed
SELECT
  SUM(viewed = 1) AS viewed,
  SUM(viewed = 0) AS unviewed,
  COUNT(*) AS total
FROM inquiries;

-- View full details of a specific inquiry
SELECT * FROM inquiries WHERE id = 1;
```

## Creating Data

### Add a Solution

```sql
INSERT INTO solutions (icon, title, description, details)
VALUES ('🔍', 'SEO Optimization', 'Improve your search rankings with AI-driven SEO.', 'Detailed description here...');
```

### Add a Project

```sql
-- First find the solution_id
SELECT id, title FROM solutions;

-- Then insert the project
INSERT INTO projects (solution_id, title, description, client_name, status)
VALUES (1, 'New Project Name', 'Project description here', 'Client Corp', 'completed');
```

### Add an Admin User

```sql
-- Note: You should use the seed script instead, as passwords need bcrypt hashing.
-- This is just for reference — the hash below is NOT valid.
-- Use: cd backend && python -m app.seed
```

## Editing Data

### Update a Solution

```sql
UPDATE solutions
SET title = 'Updated Title', description = 'Updated description'
WHERE id = 1;
```

### Update a Project

```sql
-- Change project status
UPDATE projects SET status = 'completed' WHERE id = 3;

-- Move a project to a different solution category
UPDATE projects SET solution_id = 2 WHERE id = 5;

-- Update project details
UPDATE projects
SET title = 'New Title', description = 'New description', client_name = 'New Client'
WHERE id = 1;
```

### Mark an Inquiry as Viewed

```sql
UPDATE inquiries SET viewed = 1 WHERE id = 1;

-- Mark all as viewed
UPDATE inquiries SET viewed = 1 WHERE viewed = 0;
```

## Deleting Data

### Delete a Specific Inquiry

```sql
DELETE FROM inquiries WHERE id = 1;
```

### Delete All Viewed Inquiries

```sql
DELETE FROM inquiries WHERE viewed = 1;
```

### Delete a Project

```sql
DELETE FROM projects WHERE id = 1;
```

### Delete a Solution (Cascades to Its Projects)

```sql
-- WARNING: This also deletes all projects under this solution
DELETE FROM solutions WHERE id = 1;
```

### Clear All Inquiries

```sql
TRUNCATE TABLE inquiries;
```

## Useful Debugging Queries

```sql
-- Check if the database exists
SHOW DATABASES LIKE 'prasouls';

-- Check table row counts
SELECT 'admin_users' AS tbl, COUNT(*) AS rows FROM admin_users
UNION ALL SELECT 'solutions', COUNT(*) FROM solutions
UNION ALL SELECT 'projects', COUNT(*) FROM projects
UNION ALL SELECT 'inquiries', COUNT(*) FROM inquiries;

-- Check foreign key relationships (projects -> solutions)
SELECT p.id, p.title, p.solution_id, s.title AS solution_title
FROM projects p
LEFT JOIN solutions s ON p.solution_id = s.id
WHERE s.id IS NULL;
-- (If this returns rows, there are orphaned projects)

-- View recent inquiries with truncated details
SELECT id, name, email, LEFT(job_details, 50) AS details_preview, viewed, submitted_at
FROM inquiries
ORDER BY submitted_at DESC
LIMIT 10;
```

## Exiting MySQL

```sql
EXIT;
-- or press Ctrl+D
```
