# CALIFNCO SOFTWARE DEVELOPER ROUND 1 — FINAL SUBMISSION

## 1. GitHub Repository Link
https://github.com/Rakha999888/SoftwareDeveloperHiring-_Rakha

## 2. Live Web App Preview URL
https://api.smlone.cloud

## 3. n8n Automation Workflow
- **Workflow Name**: Califnco Daily Instagram & WhatsApp Status AI Automation
- **Workflow ID**: `0BsOY6vGFcpi4e7X`
- **Instance URL**: https://n8n-jua7.srv1825659.hstgr.cloud/

## 4. Key Features Implemented (Mobile App 75 pts + AI Automation 25 pts + Bonus)
- **Customer Portal**: 54-item product catalog (water purifiers, RO systems, spares), shopping cart, checkout with official Razorpay Test Mode SDK (`rzp_test_...`), order history, and service booking with OpenStreetMap integration.
- **Dealer Portal**: Dedicated dealer login with wholesale/bulk pricing tiers and bulk order management.
- **Admin Dashboard**: Comprehensive order management, dealer approval queue, and service desk.
- **AI Automation & Bonus (+15 pts)**: Automated daily n8n workflow for AI image generation, AI caption generation, Meta Graph API (Instagram posting), and WAHA (WhatsApp Status posting), plus UI polish (dark mode & animations).

## 11. Approach & Notes
- **Architecture choices**: Built as a modular React Single Page Application (SPA) powered by Vite, featuring segregated portal modules (Customer Portal, Dealer Portal, and Admin Dashboard). Integrated official Razorpay Test Mode Checkout SDK, embedded OpenStreetMap for geolocation, and deployed automated daily workflows via n8n connected to Meta Graph API and WAHA.
- **Trade-offs**: Choosing a modular SPA architecture with standalone HTML packaging ensures high performance, instant client-side transitions, and zero-setup deployment (runnable directly in any browser). However, it relies on client-side state management for multi-role workflows and requires careful handling of bundle size and browser security sandboxing when running offline.
- **Key learnings**: Designing robust multi-portal e-commerce workflows requires clear role separation (Customer vs. Dealer vs. Admin) and strict adherence to payment and automation standards. Combining responsive React component design with automated n8n background pipelines significantly accelerates end-to-end feature delivery and operational testing.

## 12. Future Roadmap & Scalability
- **Mobile Native App Packaging**: Migrating the React web codebase to a native mobile application framework using Capacitor or React Native to publish direct `.apk` and `.ipa` builds to Google Play Store and Apple App Store.
- **Backend Persistence & Cloud DB Integration**: Transitioning from client-side mock states and local storage to a fully synchronized backend database (Firebase Firestore / PostgreSQL) with JWT authentication and real-time order tracking.
- **Advanced AI & Omnichannel Automation**: Expanding the n8n automation pipeline to include AI-powered customer support chatbots and multi-channel notification broadcasts.
- **Automated Testing & CI/CD Pipelines**: Implementing comprehensive end-to-end (E2E) testing with Playwright / Cypress and automated CI/CD deployment pipelines via GitHub Actions.
