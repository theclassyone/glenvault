(JUST TO BE CLEAR - THIS IS JUST A BASE! WORK AND DIRECTION MAY CHANGE WITH FURTHER PROMPTS!)
(THE PROJECT IS NOT FOR MARKETTING OR PUBLIC USE - THIS IS ONLY FOR ONE SCHOOL)

BulkPapers – Aim & Goals
1. Core Aim
BulkPapers aims to become a centralized, accessible learning platform for students studying under CAIE (Cambridge Assessment International Education) At Glenrich International by providing:
📄 Easy access to past examination papers
📝 High-quality, structured study notes
All in one place, with a focus on simplicity, clarity, and accessibility.

2. Problem Statement
Students preparing for CAIE exams often face:
Scattered resources across multiple websites
Difficulty finding reliable and organized notes
Limited access to free, high-quality revision material
Poor user experience when navigating existing platforms
BulkPapers exists to eliminate these friction points.

3. Primary Goals
3.1 Centralization
Create a single platform where students can access:
Past papers
Notes
Without needing to switch between multiple sources

3.2 Accessibility
Ensure all resources are free to access
Keep the platform lightweight and fast
Make it usable on all devices

3.3 Clarity in Learning
Present notes in a clean, readable format
Use structured content (Markdown system)
Highlight key insights such as:
Examiner Tips and Tricks

3.4 Exam-Focused Preparation
Align content with real exam expectations
Reinforce learning through:
Past papers (practice)
Notes (understanding)

3.5 Simplicity First
Minimal friction in navigation
Clear user flow:
Select level → choose resource → start learning
Avoid unnecessary complexity

4. Product Philosophy
BulkPapers is built on the idea that:
“Students shouldn’t struggle to find resources — they should focus on understanding them.”

5. Long-Term Vision
To evolve BulkPapers into a complete exam preparation ecosystem, including:
Subject and topic-based notes
Smart search and filtering
Personalized study tools (bookmarks, tracking)
Interactive and visual learning features

6. Role of CLIs in Achieving This
Each CLI contributes directly to this goal:
Opencode → Builds the system that delivers content reliably
Gemini → Ensures the content is clear, readable, and user-friendly
Copilot → Strengthens code quality and scalability
QA & Debug → Guarantees a smooth, error-free experience

7. Final Definition
BulkPapers is not just a repository of files.
It is a:
Student-first learning platform designed to make exam preparation simpler, faster, and more effective through structured resources and clean delivery.

BulkPapers – CLI Responsibility System (v4 Final)
7. CLI Responsibility System (FINAL STRUCTURE)

7.1 Opencode CLI (PRIMARY ENGINEER – FULL STACK)
Role:
The main developer and system owner
Responsibilities:
Full Stack Development
Frontend logic (data handling, state, routing logic)
Backend logic (mock APIs, file access)
System architecture decisions
Core Systems Ownership
Papers retrieval system
Notes rendering system:
Markdown parsing
Custom syntax engine (<image.png>, #e_ _e#)
Integration
Connect:
UI ↔ APIs ↔ filesystem
Ensure full application flow works end-to-end
Authority
Final say on implementation
Defines structure all other CLIs follow

7.2 Gemini CLI (FRONTEND & DESIGN SPECIALIST)
Role:
Owns everything visual and user-facing
Responsibilities:
UI/UX Design
Homepage
Auth pages
Dashboard
Resource selection (Papers vs Notes)
Component Design
Reusable components:
Cards
Layouts
Navigation
Notes Experience (HIGH PRIORITY)
Design:
Notes reader layout
Typography system
Spacing & readability
Implement:
ExaminerTip UI
Image display styling
Constraints
❌ No backend logic
❌ No filesystem handling
❌ No API implementation

7.3 Copilot CLI (DEVELOPER SUPPORT ENGINE)
Role:
A support engineer assisting Opencode, handling smaller scoped technical tasks.
Responsibilities:
Code Quality & Refactoring
Clean up code written by Opencode
Improve structure & readability
TypeScript & Safety
Add:
Interfaces
Types
Enums (e.g., ResourceType)
Utilities & Helpers
Write:
Regex for markdown parsing
Helper functions
Reusable logic blocks
Optimization
Improve performance
Suggest better patterns

7.4 QA & Debug CLI (MERGED ROLE – FINAL)
(Previously: Legacy Gemini + Legacy Copilot)
Role:
Handles testing, debugging, and stability

Responsibilities:
End-to-End Testing
Test full flows:
Homepage → Login → Dashboard → Level → Resource → Content


UI Testing
Responsiveness
Layout consistency
Accessibility checks

Bug Detection
Catch:
Routing errors
Rendering issues
Broken markdown parsing
UI glitches

Edge Case Handling
Empty notes
Missing images (<image.png> not found)
Invalid syntax:
Broken #e_ _e# blocks

Bug Fixing
Fix crashes
Stabilize rendering
Ensure smooth UX

8. Updated Development Workflow
1. Opencode
   → Builds full system (core logic + integration)

2. Gemini
   → Designs and implements UI

3. Copilot
   → Refines, types, and optimizes code

4. QA & Debug CLI
   → Tests everything and fixes issues


9. Key Improvements from This Change
✅ Reduced Complexity
Fewer roles → clearer ownership
✅ No Overlap
Each CLI has a strict domain
✅ Faster Development
Less coordination overhead
✅ Stronger Stability Layer
Dedicated QA + debugging role

10. Final Role Summary
CLI
Role
Focus
Opencode
Full Stack Engineer
Core system + integration
Gemini
Frontend Designer
UI/UX
Copilot
Dev Support
Code quality + utilities
QA & Debug
Testing & Fixing
Stability