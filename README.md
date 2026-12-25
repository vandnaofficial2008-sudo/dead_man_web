# HabitWeird

> *"What if a web-application existed that actually punished you for procrastinating?"*

**HabitWeird** is a behavioral accountability web app built with the **MERN stack** and **Upstash QStash**. Set a task, pick a deadline, and choose a real consequence. If you finish on time and mark it complete, nothing happens. If you miss the deadline, HabitWeird automatically fires a penalty message to your chosen platform—even if the main backend server is asleep.

---

## 💡 The Idea
Standard to-do lists rely on willpower—and snooze buttons are too easy to tap. **HabitWeird** flips the script by adding stakes to your tasks:
1. **Log in** and connect your preferred messaging channels.
2. **Create a task** with a strict deadline.
3. **Pick your penalty channel:**
   - 📧 **Email** (via Nodemailer)
   - ✈️ **Telegram** (via Bot API deep-link sync)
   - 💬 **Discord** (via OAuth2 incoming webhooks)
4. **Beat the clock—or face the consequence.**

---

## ⚙️ Architecture & How It Works

Instead of relying on fragile in-memory cron jobs that die when free-tier servers spin down, HabitWeird delegates delayed execution to **Upstash QStash** (a serverless HTTP message queue and scheduler).

```text
User (React Frontend)
  │
  ├─► Creates Task + Deadline + Penalty Choice
  ▼
Express / Node.js API ──► Saves Task & Channel Metadata (MongoDB)
  │
  └─► Schedules delayed callback via Upstash QStash
                                │
                  (Deadline Reached — Server wakes up)
                                │
                                ▼
                  QStash hits Webhook Endpoint
                                │
                 ┌──────────────┴──────────────┐
           [Task Completed?]            [Still Incomplete?]
                 │                             │
            Do Nothing               Fire Penalty Sender
                                   (Email / Telegram / Discord)
```

---

## 🗄️ Database Schema

HabitWeird separates user authentication, task tracking, and third-party channel credentials into clean Mongoose collections.

---

## 🛠️ Tech Stack
- **Frontend:** React *(in progress)*
- **Backend:** Node.js, Express.js
- **Database:** MongoDB & Mongoose
- **Authentication:** Email Verification
- **Serverless Scheduling:** Upstash QStash
- **Penalty Integrations:** Nodemailer (Gmail), Telegram Bot API, Discord OAuth2 Webhooks

---

## 🚧 Project Status

HabitWeird is currently **under active development**:

- [x] User authentication & email verification flow
- [x] Multi-channel integrations (Gmail, Telegram Bot sync, Discord OAuth2 webhooks)
- [x] Modular penalty dispatchers (`Email`, `Telegram`, `Discord`)
- [ ] Upstash QStash delayed trigger & signature verification wiring
- [ ] React frontend dashboard & task timer UI
- [ ] Task cancellation / early-completion QStash message revocation

---

## 🤝 Contributing & Feedback
Got a weird, funny, or brutal idea for a future penalty integration? Drop a suggestion, this project started with *"What if?"* and is built for creative accountability.
