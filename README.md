HealthQuest – Gamified Wellness and Habit Tracking Platform

• Project Overview

HealthQuest is a full-stack, web-based wellness platform designed to improve long-term health habit adherence through gamification, social engagement, and data-driven tracking. The platform transforms routine wellness activities into an interactive experience by integrating experience points, streaks, challenges, leaderboards, and redeemable rewards.

The system addresses the problem of declining user engagement in traditional fitness and wellness applications by combining personal habit tracking, team-based challenges, and community interaction within a single, scalable platform.

This project was developed as part of the course UBCA301L – Full Stack Application Development.

• Problem Statement

Many existing health and fitness applications focus on isolated metrics such as steps or workouts and fail to sustain user motivation over time. The absence of meaningful incentives, social accountability, and progress continuity results in poor long-term adoption.

HealthQuest aims to solve this problem by providing:

Centralized habit and wellness tracking

Individual and team-based challenges

Social interaction through shared moments and likes

A transparent points and rewards system to encourage sustained participation

• Key Features

User authentication and profile management using Firebase

Daily habit and goal tracking with progress visualization

Wellness activity logging and weekly summaries

Individual and team-based wellness challenges

Experience points, streaks, badges, and leaderboards

Social feed for sharing moments with likes and interactions

Rewards store for redeeming accumulated points

Aggregated, de-identified analytics for program evaluation

• System Architecture

HealthQuest follows a modular full-stack architecture:

Frontend

Multi-page web application

Built using HTML, Tailwind CSS, and vanilla JavaScript

Responsive design for desktop and mobile devices

Interactive charts using Chart.js

Backend

Node.js with Express.js

RESTful API design

Modular route and controller structure

Business logic for challenges, rewards, streaks, and points

Database

MongoDB with Mongoose ODM

Structured schemas for Users, Habits, Goals, Challenges, Teams, Moments, and Wellness Summaries

Authentication

Firebase Authentication on the client

Server-side Firebase token verification using Firebase Admin SDK

• Core Modules
User Authentication and Profile Management

Handles secure user login, profile creation, and identity verification through Firebase. All protected API endpoints enforce token validation.

Habit, Goal, and Wellness Tracking

Allows users to define personal goals, track habits, log wellness activities, and view aggregated progress summaries and charts.

Challenges and Team Management

Supports both individual and team-based challenges with automated progress tracking, XP allocation, and leaderboard updates.

Social Feed and Community Interaction

Enables users to share wellness moments (images and captions), view a community feed, and interact through likes and team communication.

Gamification and Rewards

Implements experience points, streaks, badges, and a rewards redemption system to reinforce motivation and engagement.

Analytics and Reporting

Aggregates de-identified wellness metrics to support program evaluation and future institutional reporting.

• Technology Stack

Frontend: HTML, Tailwind CSS, JavaScript, Chart.js

Backend: Node.js, Express.js

Database: MongoDB, Mongoose

Authentication: Firebase Authentication

Development Tools: VS Code, Docker, Docker Compose

• Security and Privacy

Mandatory server-side Firebase token verification

Input validation and sanitization on all API endpoints

Minimal storage of personally identifiable information

Support for user data deletion requests

Secure handling of user-uploaded media via external storage (recommended)