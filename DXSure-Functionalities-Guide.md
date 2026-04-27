# DXSure CRM Functionalities Guide

## 1. Project Overview

**Project Name:** DXSure CRM  
**Company Context:** DXSure Digital Transformation for Sure CRM  
**Purpose:** Manage client operations, ticketing, daily planning, user management, and financial records for an IT services business.

DXSure CRM is designed for two user roles:

1. Admin
2. Employee

Both roles log in through the same authentication system, but each role sees different menus and permissions.

---

## 2. How the System Works (End-to-End)

1. User opens the login page and enters email + password.
2. Backend verifies credentials and returns a secure token.
3. Frontend stores token and user details locally.
4. System checks user role.
5. User is redirected to role-specific dashboard:
   - Admin -> Admin Dashboard
   - Employee -> Employee Dashboard
6. Every page request uses the token for secure API access.
7. All create/update actions are saved in MongoDB and shown in table/list views.

---

## 3. Role-Based Access Model

1. **Admin role** can access management and control modules such as user creation, team day plans, records, tickets, and financial day book.
2. **Employee role** can access client operations, vendor entry, petty cash, payments, and personal daily planning.
3. Unauthorized access is blocked by protected routes and backend middleware.

---

## 4. Admin Functionalities

## 4.1 Dashboard

**Purpose:** Quick snapshot of business and operational status.

**What Admin sees:**

1. Total Users
2. Total Tickets
3. Total Clients
4. Total Day Plans
5. Total Financial Entries

**Why it matters:** Helps Admin monitor overall system health in one view.

---

## 4.2 Track Record

**Purpose:** Audit and monitor user activity logs.

**What Admin can do:**

1. View ticket and day plan based records.
2. Filter by date.
3. Filter by specific user.
4. Review activity timeline in descending order.

**Why it matters:** Improves accountability and simplifies performance tracking.

---

## 4.3 Raise Ticket

**Purpose:** Create service or work tickets and assign tasks.

**What Admin can do:**

1. Create ticket with title and description.
2. Set priority (Low, Medium, High).
3. Assign ticket to an employee.
4. Review open ticket list and assignment status.

**Why it matters:** Ensures proper issue tracking and clear ownership.

---

## 4.4 Day Plan View

**Purpose:** Monitor daily task plans submitted by team members.

**What Admin can do:**

1. View all day plans.
2. See task details, date, status, and employee name.
3. Track day-wise planning discipline.

**Why it matters:** Helps Admin review workload planning and execution readiness.

---

## 4.5 Create User

**Purpose:** Add new users to the system with role assignment.

**What Admin can do:**

1. Enter name, email, password.
2. Assign role (Admin or Employee).
3. Save user and view in user list.

**Why it matters:** Supports team onboarding and access control.

---

## 4.6 Day Book

**Purpose:** Maintain profit and loss style daily financial records.

**What Admin can do:**

1. Add financial entries as Income or Expense.
2. Enter title, amount, and note.
3. View all entries in a structured table.

**Why it matters:** Supports basic financial monitoring and decision-making.

---

## 5. Employee Functionalities

## 5.1 Dashboard

**Purpose:** Quick operational summary for daily work.

**What Employee sees:**

1. Total Clients
2. Total Tickets
3. Total Day Plans
4. Payment/entry count summary

**Why it matters:** Gives a fast understanding of work context.

---

## 5.2 Client Enquiry

**Purpose:** Capture and manage initial client enquiries.

**What Employee can do:**

1. Add enquiry details (name, email, phone, company).
2. Save as enquiry category.
3. View enquiry list with status.

**Why it matters:** Starts the CRM pipeline from first contact.

---

## 5.3 Client Follow

**Purpose:** Track and update follow-up actions.

**What Employee can do:**

1. View clients requiring follow-up.
2. Update follow status (pending, called, converted).
3. Keep follow-up progress current.

**Why it matters:** Prevents lead drop-off and improves conversion chances.

---

## 5.4 Client Lead

**Purpose:** Manage potential clients in lead stage.

**What Employee can do:**

1. Add lead information.
2. Update lead status (new, in progress, won, lost).
3. Track movement in lead pipeline.

**Why it matters:** Structures sales progression and opportunity tracking.

---

## 5.5 Client Registration

**Purpose:** Register confirmed clients.

**What Employee can do:**

1. Enter final client details.
2. Save under client category.
3. View registered client list.

**Why it matters:** Converts leads into active customer records.

---

## 5.6 Petty Cash Entry

**Purpose:** Record small daily office expenses.

**What Employee can do:**

1. Add expense title, amount, and note.
2. Save as expense type.
3. View petty cash history.

**Why it matters:** Improves small-expense transparency.

---

## 5.7 Vendor Registration

**Purpose:** Maintain supplier/vendor data.

**What Employee can do:**

1. Add vendor name, email, phone, and address.
2. Save vendor profile.
3. View vendor table for future use.

**Why it matters:** Centralizes procurement contact records.

---

## 5.8 Employee Payment

**Purpose:** View employee-related payment records.

**What Employee can do:**

1. View salary/payment entries tagged as employee payment.
2. Check amount, date, and notes.

**Why it matters:** Supports payment visibility and record transparency.

---

## 5.9 Client Payment

**Purpose:** Record and monitor incoming client payments.

**What Employee can do:**

1. Add client payment details (name, amount, note).
2. Save payment with client type.
3. View payment history with date and amount.

**Why it matters:** Keeps revenue records current.

---

## 5.10 Day Plan Entry

**Purpose:** Submit daily task plans.

**What Employee can do:**

1. Add task details.
2. Select date and status.
3. Save and view daily planning entries.

**Why it matters:** Improves daily execution planning and reporting.

---

## 6. Data Flow Summary

1. Forms capture data on frontend pages.
2. API requests are sent to Express routes.
3. Controllers validate/process data.
4. MongoDB stores records in collections (users, clients, tickets, payments, day plans, vendors, expenses).
5. Lists/tables fetch latest data and display to the user.

---

## 7. Practical Explanation Script (For Presenting to Others)

You can explain the system in this simple sequence:

1. DXSure CRM has role-based access with Admin and Employee users.
2. Admin controls users, monitoring, team planning, ticketing, and day book finance.
3. Employees handle client lifecycle operations from enquiry to registration, plus follow-up, vendor and petty cash entries, payments, and day planning.
4. Every action is stored in MongoDB and reflected in module-specific tables.
5. This structure keeps operations organized, improves accountability, and supports business growth with clear records.

---

## 8. Conclusion

DXSure CRM provides:

1. Structured client management
2. Controlled team workflow through role-based access
3. Better task visibility through tickets and day plans
4. Financial tracking through day book, petty cash, and payments
5. A centralized and easy-to-explain CRM process for daily operations
