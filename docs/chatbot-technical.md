# ChatBot - Technical Documentation

## Overview

The PraSouls ChatBot is a floating assistant widget that answers visitor questions about the company's services, location, pricing, and more. It is entirely client-side with one backend dependency: it fetches the solutions list on startup to provide dynamic, up-to-date responses.

## Architecture

```
┌─────────────────────────────────────────────────┐
│  ChatBot Component (frontend/src/components/)   │
│                                                 │
│  ┌───────────┐    ┌──────────────────────────┐  │
│  │ User      │───>│ getBotReply()            │  │
│  │ Input     │    │                          │  │
│  └───────────┘    │  1. Check solutions/     │  │
│                   │     services keywords    │  │
│  ┌───────────┐    │  2. Match specific       │  │
│  │ Solutions │    │     solution by name     │  │
│  │ (from API)│───>│  3. Fall back to         │  │
│  └───────────┘    │     static FAQ           │  │
│                   │  4. Default fallback     │  │
│                   └──────────────────────────┘  │
│                              │                  │
│                   ┌──────────v──────────┐       │
│                   │  Message Display    │       │
│                   │  (whitespace-pre)   │       │
│                   └─────────────────────┘       │
└─────────────────────────────────────────────────┘
```

## How It Works

### 1. Data Loading

On component mount, the chatbot fetches solutions from `GET /api/solutions`:

```typescript
useEffect(() => {
  getSolutions().then(setSolutions).catch(() => {});
}, []);
```

This gives the chatbot access to all solution titles, descriptions, and detailed text. If the backend is unavailable, the chatbot still works with static FAQ responses — the fetch failure is silently caught.

### 2. Message Processing Pipeline

When a user sends a message, `getBotReply(input, solutions)` processes it through a priority chain:

**Priority 1 — Solutions/Services List Request**

If the input contains keywords like `"solution"`, `"service"`, `"offer"`, `"provide"`, or `"what do you do"`, the bot first checks if a specific solution is mentioned. If not, it lists all solutions:

```
Here's what we offer:

🧠 AI Consulting
💻 Custom Software Development
📊 Data Analytics & Visualization
🤖 Machine Learning Solutions
⚙️ Process Automation
☁️ Cloud Solutions & Migration

Ask about any specific solution for more details!
```

**Priority 2 — Specific Solution Match**

The bot tries to match any significant word (length > 2) from solution titles against the user's input. For example, `"tell me about automation"` matches `"Process Automation"` because `"automation"` appears in the title. When matched, it returns the full details:

```
⚙️ Process Automation

Our process automation solutions eliminate manual, repetitive work...
```

**Priority 3 — Static FAQ**

A hardcoded keyword-response map handles common questions:

| Keywords | Response Topic |
|----------|---------------|
| `hello`, `hi` | Greeting |
| `contact` | Contact page info |
| `pricing`, `price`, `cost` | Pricing info |
| `location`, `where` | Office location |
| `hours`, `time` | Business hours |
| `about`, `who` | Company info |
| `thank`, `thanks` | Acknowledgment |
| `bye` | Farewell |

**Priority 4 — Fallback**

If nothing matches:
```
I'm not sure about that. Try asking about our solutions, services, location, pricing, or contact info!
```

### 3. Keyword Matching Logic

The matching is case-insensitive substring search:

```typescript
function getBotReply(input: string, solutions: Solution[]): string {
  const lower = input.toLowerCase();

  // Check for list request keywords
  if (lower.includes("solution") || lower.includes("service") || ...) {
    // Try specific match first, then list all
  }

  // Try matching a specific solution by title words
  const match = findMatchingSolution(input, solutions);
  if (match) return `${match.icon} ${match.title}\n\n${match.details}`;

  // Static FAQ lookup
  for (const [keyword, response] of Object.entries(STATIC_FAQ)) {
    if (lower.includes(keyword)) return response;
  }

  return FALLBACK;
}
```

The `findMatchingSolution` function splits each solution title into words and checks if any word (longer than 2 characters) appears in the input:

```typescript
function findMatchingSolution(input: string, solutions: Solution[]): Solution | null {
  const lower = input.toLowerCase();
  for (const s of solutions) {
    const titleWords = s.title.toLowerCase().split(/\s+/);
    for (const word of titleWords) {
      if (word.length > 2 && lower.includes(word)) return s;
    }
  }
  return null;
}
```

## UI Features

### Floating Button

A fixed-position circular button at the bottom-right corner toggles the chat panel open/closed. Icon switches between a chat bubble (closed) and an X (open).

### Resizable Window

The chat panel can be resized by dragging the top-left corner handle:

- **Minimum size:** 300px wide, 280px tall
- **Maximum size:** 600px wide, 600px tall
- Resize is implemented with mouse event listeners on `document` to allow smooth dragging even when the cursor leaves the handle area
- `userSelect: none` is set on `document.body` during drag to prevent text selection

### Message Display

Messages use `whitespace-pre-line` CSS to preserve newlines in bot responses (important for the solutions list format). User messages appear right-aligned in blue; bot messages left-aligned in gray.

### Auto-Scroll

A ref at the bottom of the message list triggers `scrollIntoView({ behavior: "smooth" })` whenever messages change.

## File Location

```
frontend/src/components/ChatBot.tsx
```

## Limitations

- **No conversation context** — each message is processed independently. The bot doesn't remember previous messages in the conversation.
- **Keyword-only matching** — no NLP or fuzzy matching. `"What can you build?"` won't match any solution unless it contains a keyword like `"solution"` or a title word.
- **First-match wins** — if a message matches multiple solutions, only the first match is returned.
- **No admin configurability** — the static FAQ responses are hardcoded. Only the solutions data is dynamic from the backend.

## Possible Improvements

- Add fuzzy matching or synonym support
- Integrate with an actual AI API (OpenAI/Claude) for natural conversation
- Allow admin to configure FAQ responses from the dashboard
- Add conversation context to handle follow-up questions
- Add typing indicator animation for bot responses
