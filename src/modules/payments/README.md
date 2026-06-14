# Payments Module

The Payments module manages premium class purchases and subscription billing.

The primary responsibility of this module is to convert successful payments into learning access.

Provider:

- Xendit

Supported monetization models:

- One-Time Class Purchase
- Subscription Billing

---

# Business Responsibilities

The module is responsible for:

- Creating checkout orders
- Creating Xendit invoices
- Processing payment webhooks
- Managing payment lifecycle
- Granting learning access
- Creating enrollments
- Recording financial transactions
- Supporting mentor revenue analytics

The module is NOT responsible for:

- Learning progress
- Class content management
- Authorization logic
- Revenue payout execution

---

# Core Payment Flow

Premium Class Purchase

Learner
↓
Create Order
↓
Create Xendit Invoice
↓
Redirect To Checkout
↓
Payment Success
↓
Webhook Received
↓
Validate Signature
↓
Update Order
↓
Create Payment Record
↓
Create Entitlement
↓
Create Enrollment
↓
Unlock Learning Content

---

# Domain Relationships

LearningClass
↓
Order
↓
Payment
↓
Entitlement
↓
Enrollment

## LearningClass

Purchased educational product.

## Order

Represents checkout intent.

Status:

- PENDING
- PAID
- FAILED
- EXPIRED

## Payment

Represents successful payment confirmation.

## Entitlement

Represents access ownership.

Source of truth for premium access.

## Enrollment

Represents learner participation and progress tracking.

Created automatically after successful payment.

---

# Supported Payment Models

## One-Time Purchase

Learner purchases a single premium class.

Result:

- Permanent entitlement
- Automatic enrollment

## Subscription

Learner subscribes to a premium plan.

Result:

- Access granted through subscription entitlement
- Access expires when subscription ends

---

# Webhook Processing

Webhook processing must be idempotent.

Requirements:

- Duplicate webhook must not create duplicate payment records.
- Duplicate webhook must not create duplicate enrollments.
- Duplicate webhook must not create duplicate entitlements.

Validation:

- Signature verification
- Invoice verification
- Amount verification

---

# Access Rules

## Free Class

Accessible without payment.

## Premium Class

Requires:

- Authenticated user
- Active entitlement

Entitlement is the source of truth.

Order status alone must never be used to determine access.

---

# Revenue Tracking

Revenue metrics are derived from PAID orders only.

Used by:

- Mentor Dashboard
- Admin Financial Analytics

Metrics:

- Total Sales
- Revenue Today
- Revenue Monthly
- Revenue Lifetime

---

# Notifications

Events:

## Payment Success

Notify learner.

## Payment Failed

Notify learner.

## Payment Expired

Notify learner.

---

# Security Requirements

- Validate Xendit callback token
- Validate webhook signature
- Validate payment amount
- Prevent duplicate processing
- Use HTTPS only

---

# Testing Checklist

## Checkout

- Create order
- Create invoice
- Redirect checkout

## Payment

- Successful payment
- Failed payment
- Expired payment

## Webhook

- Valid webhook
- Invalid signature
- Duplicate webhook

## Access

- Entitlement created
- Enrollment created
- Premium content unlocked

## Revenue

- Revenue calculation
- Mentor analytics update