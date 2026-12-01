# 11. Approach & Notes

- **Architecture choices**: 
  Built as a modular React Single Page Application (SPA) powered by Vite, featuring segregated portal modules (Customer Portal with 54-item catalog, Dealer Portal with wholesale pricing, and Admin Dashboard). Integrated official Razorpay Test Mode Checkout SDK (`rzp_test_...`), embedded OpenStreetMap for service geolocation tracking, and deployed automated daily workflows via n8n connected to Meta Graph API (Instagram) and WAHA (WhatsApp Status).

- **Trade-offs**: 
  Choosing a modular SPA architecture with standalone HTML packaging ensures high performance, instant client-side transitions, and zero-setup deployment (runnable directly in any browser). However, it relies on client-side state management for multi-role workflows and requires careful handling of bundle size and browser security sandboxing when running offline.

- **Key learnings**: 
  Designing robust multi-portal e-commerce workflows requires clear role separation (Customer vs. Dealer vs. Admin) and strict adherence to payment and automation standards. Combining responsive React component design with automated n8n background pipelines significantly accelerates end-to-end feature delivery and operational testing.
