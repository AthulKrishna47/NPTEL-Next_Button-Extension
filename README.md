# 🚀 NPTEL Next-Video Fast-Forward

As a **Engineering Student**, I spend a significant amount of my day on the NPTEL platform for courses like **Discrete Mathematics**. I noticed a small but persistent friction point: every time a lecture ends, I have to scroll through long transcripts and comments just to find the "Next" button.

> **The Goal:** Stay in the "flow state" by eliminating unnecessary scrolling between lectures.

---

## 🛠️ The Solution
I built a lightweight **Edge extension** that injects a floating **"Next Video →"** button directly onto the player interface. It doesn't just "click" a button; it intelligently navigates the NPTEL unit structure.

### Key Features:
* **Smart UI**: A fixed-position button that stays with you, no matter how far you scroll.
* **Contextual Navigation**: Instead of guessing URLs, it syncs with the sidebar to find the exact next lesson in your sequence.
* **Asynchronous Validation**: Uses the **Fetch API** to "ping" the next URL. If it's a 404 (meaning the unit is over), it alerts the user instead of breaking.

---

## 📹 Video 




https://github.com/user-attachments/assets/d73bf048-fec3-4716-8101-08d26a40ef28






## 🧠 Technical Journey
Building this was a process of **iteration and reverse-engineering**:

1. **Initial Approach**: I tried simple DOM manipulation to click the sidebar items.
2. **The Challenge**: NPTEL's dynamic layout (Single Page Application) and non-sequential URL IDs (like `unit=145`, `lesson=146`) made standard "plus-one" logic fail.
3. **The Final Logic**: I moved to **URL Parameter Engineering**. The extension now parses the current lesson ID and validates the next logical step before redirecting.


---

## 🚀 Installation
1. **Clone** this repository to your local machine.
2. Open **Microsoft Edge** and go to `edge://extensions/`.
3. Toggle on **Developer Mode**.
4. Click **Load unpacked** and select the folder containing these files.
5. Refresh your NPTEL course page and start learning!

---

## 👤 About the Creator
I am **Athul Krishna A V**, a **B.Tech AIML student** . I enjoy solving real-world problems through code, whether it's debugging complex algorithms or building tools to make my study routine more efficient.

---
