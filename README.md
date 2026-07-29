# ✍️ Cosign — Modern Document Signing Platform

Cosign is a web application built with Next.js 15, TypeScript, Tailwind CSS, and MongoDB. It allows users to upload PDF agreements, specify recipients, place interactive signature/date/text fields, and manage document signing workflows.

---

## ✨ Features

- **User Authentication & OTP Verification**: Secure user sign-up with password hashing (`bcryptjs`) and 6-digit OTP verification via local console logging.
- **MongoDB Atlas Integration**: Database persistence using Mongoose for users, OTPs, and documents.
- **Multi-Step Document Workflow**:
  1. **Upload**: Attach PDF agreements with automatic file-to-Base64 encoding.
  2. **Recipients**: Add and manage multiple signers per agreement.
  3. **Field Placement**: Interactive canvas to assign signature, date, and text fields to specific signers.
- **Dashboard**: Track sent, pending, and signed document statuses.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Server Actions, API Routes)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) with [Mongoose](https://mongoosejs.com/)
- **Security**: `bcryptjs` for password hashing

---

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- A **MongoDB Atlas** database cluster

---

### 2. Environment Setup

Create a `.env.local` file in the root directory of your project:

```env
MONGODB_URI=your_mongodb_connection_string