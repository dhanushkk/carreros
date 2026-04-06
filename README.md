# CareerOS Platform – GeeksForGeeks Style Career Portal

## 🚀 What's Inside

This is a complete, client-side career platform with:

### Pages
1. **index.html** – Dashboard with live job counter, topic overview, resume previews
2. **learn.html** – GFG-style learning hub with DSA, Aptitude, Reasoning, CS Core
3. **jobs.html** – Real-time job portal (simulated, refreshes every 30s)
4. **resume.html** – Resume builder with 15+ templates + primary selection
5. **chatbot.html** – AI chatbot with job training mode + chat history

### Features
✅ 15+ Resume Templates with primary selection (synced to job matching)
✅ Real-time job listings (100–300 new jobs every 30 seconds)
✅ "Train with AI" on any job — saves chat history per job
✅ Learn section with all topics: DSA, Quant, Logical, Verbal, CS Core, System Design
✅ Each subtopic: Learn (full notes) + Mock Test + Download
✅ Chat history saved to localStorage per session

## 🔧 Setup

### Option 1: Just open in browser
Double-click `index.html` — everything works offline!

### Option 2: Connect real AI (Optional)
In `chatbot.html`, line ~190, replace:
```
'Authorization': 'Bearer YOUR_OPENROUTER_KEY_HERE'
```
with your OpenRouter API key from https://openrouter.ai/

### Option 3: Backend Integration
The Spring Boot backend from your original project can be used for the chatbot.
Point the fetch URL in chatbot.html to your Spring Boot API endpoint.

## 📂 File Structure
```
careeros-platform/
├── index.html      # Dashboard
├── learn.html      # Learning hub (GFG style)
├── jobs.html       # Job portal
├── resume.html     # Resume builder (15+ templates)
├── chatbot.html    # AI chatbot with training mode
└── README.md       # This file
```

## 💡 Customization
- Jobs: All generated client-side. Replace with real API calls.
- Resume download: Currently text format. Integrate jsPDF for real PDF.
- Chat: Fallback responses built-in. Add OpenRouter key for real AI.

Built with ❤️ for placement warriors | CareerOS 2025
