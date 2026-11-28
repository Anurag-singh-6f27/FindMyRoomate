<div align="center">

# 🏠 Smart Flatmate Matching Platform

### Finding an affordable place to live is hard.<br>Finding the right people to live with is harder.<br>**We solve both together.**

![Status](https://img.shields.io/badge/status-planning-blue)
![Stage](https://img.shields.io/badge/stage-pre--MVP-orange)
![First Launch](https://img.shields.io/badge/first%20launch-Nagpur-green)
![Vision](https://img.shields.io/badge/vision-across%20India%20and%20beyond-purple)
![Contributions](https://img.shields.io/badge/contributions-welcome-brightgreen)

</div>

---

## 📖 Table of Contents

- [The Problem](#-the-problem)
- [Our Vision](#-our-vision)
- [Who It's For](#-who-its-for)
- [Where We're Starting](#-where-were-starting)
- [How It Works](#-how-it-works)
- [MVP Features](#-mvp-features)
- [How Matching Works](#-how-matching-works)
- [What's Not in the MVP](#-whats-not-in-the-mvp)
- [Roadmap](#-roadmap)
- [How We'll Measure Success](#-how-well-measure-success)
- [Risks We're Planning For](#-risks-were-planning-for)
- [Project Status](#-project-status)

---

## 😩 The Problem

Every year, thousands of students, interns, fresh graduates and early-career professionals move to new cities for education and work, from Nagpur and Pune to Indore, Hyderabad, Kota and Bengaluru. Most can't afford an entire apartment alone, so they look for shared accommodation.

Today, that search happens through brokers, WhatsApp and Telegram groups, social media posts and generic property websites. A typical post looks like this:

> *"Need flatmate, budget ₹8,000, DM me"*

That tells you almost nothing. The result:

| Pain point | What it looks like |
|---|---|
| 🔍 **No structured discovery** | The same questions get repeated with every candidate. |
| ⚡ **Lifestyle mismatch** | Same budget, but clashing sleep schedules, cleanliness, guests, noise or food habits, leading to conflict and early move-outs. |
| 🧩 **Fragmented search** | Flatmate search and property search live on different platforms. |
| 🛡️ **Trust and safety worries** | Fake listings, unverified brokers and unknown flatmates, especially concerning for people new to a city. |
| 💸 **Financial uncertainty** | Unclear rent splits, deposits, brokerage and utility charges cause disputes. |
| 🏢 **Owner and broker pain** | Landlords waste time on unqualified enquiries and struggle to fill multi-bed properties. |

---

## 🎯 Our Vision

A single, unified web platform that **matches people on budget, location and lifestyle**, connects them with **verified properties**, and helps them **rent together**, in any city where newcomers need a place to live.

We're positioned as an intelligent flatmate-matching platform first, with property discovery and managed living as supporting layers over time.

---

## 👥 Who It's For

**Primary users**
Students (college and coaching) and early-career professionals, roughly **18 to 30**, relocating to a new city for study or work.

**Secondary users**
Property owners, PG operators and brokers with vacant beds or rooms.

### Three situations we serve

| Situation | What the user needs |
|---|---|
| 🙋 **"I need a flatmate"** | Find someone compatible to share a place I already have or have found. |
| 🔑 **"I need a flat"** | Find a suitable room or property within my budget and area. |
| 🤝 **"I need both"** | Find compatible people and rent an entire apartment together. |

---

## 📍 Where We're Starting

**Nagpur is our first city, not our only one.**

The product is built around people and their needs, not around one location, so it is meant to work in any city. We are starting in Nagpur because a matching product is only useful when enough people in the same area are using it. Launching narrowly lets us:

- Make sure every new user sees enough relevant profiles
- Learn what actually makes matches succeed, with real users
- Fine-tune the questionnaire and matching before scaling

```
   🟢 Now              🟡 Next                    🔵 Later
   Nagpur       ──▶    Other student and    ──▶   Cities across India
   (pilot + MVP)       employment hubs            and beyond
                       (Pune, Indore, Hyderabad,
                        Kota, Bengaluru...)
```

Expansion will follow evidence: once the Nagpur pilot shows that compatible people find each other and move in together, we take the same approach to the next city.

---

## ✨ How It Works

```
   1. Sign up          2. Answer a short       3. Get your           4. Discover &
   & choose role  ──▶     questionnaire   ──▶     profile       ──▶     connect
                         (under 5 min)          (auto-generated)     (ranked matches)

                                                                          │
                                                                          ▼
                       6. Move in together  ◀──  5. Chat & find a place together
```

---

## 🚀 MVP Features

The MVP exists to answer one question:

> **Will people in our first city, Nagpur, fill out a short questionnaire, trust the matches they receive, connect with each other, and actually move in together?**

Everything in the MVP serves that outcome. Anything that doesn't is deferred.

### 1. 🔐 Accounts and Authentication
- Email and password registration, plus social login
- Forgot password and secure sessions
- Two roles: **Seeker** and **Listing Poster** (owner or broker)

### 2. 📝 Smart Onboarding Questionnaire
- 15 to 20 questions, completed in **under 5 minutes**
- **Hard constraints:** budget range, locality or college/office area, move-in date, room type, flatmate gender preference
- **Soft preferences:** sleep schedule, cleanliness, guests, noise, food habits, smoking and drinking, pets
- **Conditional questions:** students are asked about college location; professionals about office location and work-from-home days
- Autosave, go back and edit, resume later
- Questions are managed as data, so they can be changed without rebuilding the product

### 3. 🪪 Auto-Generated Profile
- Lifestyle tags and a short description generated from your answers
- Photo, bio, visibility controls and a profile completion indicator
- Profiles are **descriptive, not fixed personality types**. Matching always uses your actual answers.

### 4. 🧠 Matching Engine *(the heart of the product)*
- Two-stage matching: hard filters, then weighted scoring
- **Mutual scoring**, so both sides' preferences count
- Overall compatibility score with a **per-category breakdown**
- A **"Why this match"** explanation and **flagged potential conflicts**
- Configurable weights that can be tuned from real user feedback

### 5. 💞 Discovery and Connection
- Ranked feed of profile cards showing compatibility scores
- **Connect**, **Pass** and **Save** actions
- Filters for budget, locality and move-in date
- A mutual connection unlocks chat
- Block and report tools

### 6. 💬 Basic Messaging
- One-to-one chat between mutually connected users
- Unread indicators
- Messages visible only to the two participants

### 7. 🏘️ Simple Property Listings
- Owners create listings with photos, rent, deposit, locality, available rooms, amenities and move-in date
- Search and filters, a details page and an enquiry button
- **Manual verification by an admin**, with honest labels such as *"documents checked"*. We never claim a guarantee of safety or ownership.

### 8. 🛠️ Minimal Admin Panel
- Approve or reject listings, review reports, suspend users
- Basic metrics: signups, profile completion, connections, chats started
- Logging of all admin actions

---

## 🧮 How Matching Works

Matching is deliberately simple to explain and easy to tune.

```
 ┌────────────────────────┐        ┌──────────────────────────────┐
 │  STAGE 1: Hard Filters │        │  STAGE 2: Weighted Scoring   │
 │                        │        │                              │
 │  ✗ Budget doesn't      │        │  Routine      ▓▓▓▓▓▓▓▓░░     │
 │    overlap             │  ───▶  │  Cleanliness  ▓▓▓▓▓▓▓░░░     │
 │  ✗ Wrong locality      │        │  Social habits▓▓▓▓▓▓▓▓▓░     │
 │  ✗ Move-in window      │        │  Food         ▓▓▓▓▓▓░░░░     │
 │    doesn't fit         │        │  Noise        ▓▓▓▓▓▓▓▓░░     │
 │  ✗ Gender preference   │        │                              │
 │    not met             │        │  ➜ Overall score + reasons   │
 └────────────────────────┘        └──────────────────────────────┘
```

**Stage 1** removes anyone who can't realistically work out. **Stage 2** ranks everyone who remains based on how well your lifestyles fit, in both directions.

Every match shows you *why* it was suggested and where you might clash, so you can decide with confidence.

---

## 🚫 What's Not in the MVP

To stay focused on proving that matching works, the following are intentionally postponed:

- Managed housing and resident management
- Payment processing and rent invoices
- Maintenance requests
- Subscriptions
- Virtual tours
- Referral programme
- AI assistant
- Multilingual interface
- Native mobile apps
- Mobile OTP login

Each of these is a large project, and none of them tests whether matching works.

---

## 🗺️ Roadmap

| Version | Theme | Highlights |
|---|---|---|
| **MVP** | *Prove matching works* | Questionnaire, profiles, matching, chat, simple listings, admin panel |
| **v1.5** | *Strengthen the core* | **Group flatmate matching**, rent-splitting calculator, shared expense tracker, visit scheduling, email then WhatsApp notifications, mobile OTP login and ID verification, "was this a good match?" feedback loop |
| **v2** | *Marketplace depth* | Expansion to more cities (Pune, Indore, Hyderabad, Kota, Bengaluru), map-based discovery, property comparison, reviews and ratings, owner and broker dashboards, featured listings, digital rental agreement records, Hindi and Marathi support, referral programme |
| **v3** | *Managed living* | Partner-managed properties, resident onboarding, rent invoicing and payments, maintenance requests, house rules, **vacancy backfill** with compatible replacements |
| **v4** | *Intelligence and scale* | Rankings learned from real outcomes, AI-assisted profiles and support, fake-listing detection, wider city expansion, native mobile apps |

> **Note:** Managed housing is capital-intensive and operationally heavy. It will be attempted only after matching shows real traction, ideally through partnerships with existing PG and flat owners.

---

## 📊 How We'll Measure Success

| Metric | Question it answers |
|---|---|
| Questionnaire completion rate | Is onboarding too long, or just right? |
| Match acceptance rate | Are our recommendations relevant? |
| Time to first connection | How quickly do users find a potential flatmate? |
| Chats started per connection | Do connections turn into conversations? |
| Enquiry-to-visit rate | Does property discovery lead to action? |
| Report rate | Are trust and safety holding up? |
| ⭐ **Successful placements** | **Did people actually move in together? (our north-star metric)** |

### Validate before we build
Before building everything, we plan a **manual pilot**: collect 50 to 100 sign-ups through a simple form at a few colleges and coaching hubs in our first city (Nagpur), match people by hand, and observe whether they connect and move in.

We'll also launch in **one or two localities and one user segment first**, so every new user sees enough relevant profiles, then expand city by city.

---

## ⚠️ Risks We're Planning For

| Risk | How we're approaching it |
|---|---|
| **Cold start** | A matching product needs enough users in the same area, so we launch in one city first and expand only once it works. |
| **Competition and habit** | Brokers, existing platforms and WhatsApp groups are entrenched. We compete on structure and compatibility. |
| **Low repeat usage** | Users leave after finding a home, so we plan to earn per placement and from the supply side. |
| **Trust and liability** | Verification will be honest about its limits, and we'll seek legal advice before handling money, documents or leases. |
| **Privacy** | Questionnaire data is sensitive. We collect only what's needed, ask for consent on visibility, and keep private messages out of matching. |

---

## 💡 Possible Revenue Model

Users are unlikely to pay for matching itself, so revenue is expected to come from the supply side and from outcomes:

- **Lead fees:** owners pay for qualified, pre-matched tenant leads
- **Placement commission:** a fee when a matched group moves into a listed property
- **Premium listings:** higher visibility for owners and brokers
- **Subscriptions:** plans for brokers and PG operators with analytics and tools
- **Managed housing margin:** a later-stage option
- **Partnerships:** movers, furniture rental, internet and utilities, newcomer bank accounts

---

## 📍 Project Status

> 🟡 **Planning phase.** No code has been written yet.

We're currently defining the problem, scope and MVP. This repository will grow as we move from planning into building.

**Indicative MVP timeline (one developer)**

| Weeks | Deliverable |
|---|---|
| 1–2 | Authentication, roles, questionnaire engine |
| 3 | Profile generation and dashboard |
| 4–5 | Matching engine, discovery feed, connections |
| 6 | Messaging, block and report |
| 7 | Property listings, search and enquiries |
| 8 | Admin panel, testing, deployment |

---

## 🤝 Get Involved

This project is at the very beginning, which is the best time to shape it. Ideas, feedback and discussion are welcome. Feel free to open an issue to share your thoughts, especially if you've ever struggled to find a flatmate or a place to live.

---

<div align="center">

**Compatible people. Verified places. One platform.** 🏡🤝

*Built with ❤️ for newcomers to every city.*

</div>