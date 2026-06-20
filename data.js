/**
 * TASK MANAGER - JS BOILERPLATE & DEMONSTRATION WORKSPACE
 * 
 * Below is the workspace for your assignment. 
 * The visual demonstration handlers (Theme Toggle, Prop vs Attr, Event Bubbling) 
 * are implemented for you to demonstrate the concepts, while the core Task Manager CRUD 
 * logic has placeholders for you to write yourself!
 */

// =========================================================================
// 1. DEMONSTRATION: HTML Attribute vs DOM Property
// =========================================================================
/**
 * THEORETICAL DIFFERENCE:
 * 
 * - input.getAttribute("value"): 
 *   Refers to the INITIAL HTML markup. It represents the value written in the HTML code.
 *   Changing the text inside the input box in the browser does NOT update this attribute.
 *   It is a static representation of the original source.
 * 
 * - input.value:
 *   Refers to the LIVE DOM property. It represents the current input state of the element.
 *   As soon as a user types or edits the text inside the text box, this property dynamically
 *   updates to match the current text content.
 */

const demoInput = document.getElementById("demo-input");
const compareBtn = document.getElementById("compare-btn");
const propOutput = document.getElementById("prop-output");
const attrOutput = document.getElementById("attr-output");

if (compareBtn && demoInput && propOutput && attrOutput) {
  compareBtn.addEventListener("click", () => {
    // 1. Get the current LIVE DOM property value
    const propertyValue = demoInput.value;
    
    // 2. Get the original HTML attribute value
    const attributeValue = demoInput.getAttribute("value");
    
    // Update the UI visualization
    propOutput.textContent = `"${propertyValue}"`;
    attrOutput.textContent = `"${attributeValue}"`;
    
    console.log("---------------------------------------");
    console.log("COMPARISON DEMO:");
    console.log("Live Property (input.value):", propertyValue);
    console.log("HTML Attribute (input.getAttribute('value')):", attributeValue);
    console.log("---------------------------------------");
  });
}


// =========================================================================
// 2. DEMONSTRATION: Event Bubbling (Propagation)
// =========================================================================
const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const childBtn = document.getElementById("child-btn");
const consoleLogs = document.getElementById("console-logs");
const clearConsole = document.getElementById("clear-console");

// Helper function to log events to our on-screen custom logger
function logToScreen(message, color) {
  if (consoleLogs) {
    const logLine = document.createElement("div");
    logLine.className = "propagation-log-line";
    logLine.style.color = color;
    logLine.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    
    // Remove initial placeholder if present
    const placeholder = consoleLogs.querySelector("div");
    if (placeholder && placeholder.style.fontStyle === "italic") {
      placeholder.remove();
    }
    
    consoleLogs.appendChild(logLine);
    consoleLogs.scrollTop = consoleLogs.scrollHeight;
  }
}

if (clearConsole) {
  clearConsole.addEventListener("click", () => {
    consoleLogs.innerHTML = `<div class="propagation-log-line" style="color: var(--text-muted); font-style: italic;">Logs cleared. Click Child Button to start...</div>`;
  });
}

// Attach event listeners to demonstrate Bubbling
if (childBtn && parent && grandparent) {
  
  childBtn.addEventListener("click", (event) => {
    const msg = "💥 Child Button clicked! Event starts bubbling.";
    console.log(msg);
    logToScreen(msg, "#34d399");
    
    // Note: If you want to stop propagation to see the difference, you can use:
    // event.stopPropagation();
  });
  
  parent.addEventListener("click", (event) => {
    const msg = "⚡ Parent Container received bubble click.";
    console.log(msg);
    logToScreen(msg, "#fbbf24");
  });
  
  grandparent.addEventListener("click", (event) => {
    const msg = "🌊 Grandparent Container received bubble click.";
    console.log(msg);
    logToScreen(msg, "#818cf8");
  });
}


// =========================================================================
// 3. THEME TOGGLE (Uses classList, dataset, and setAttribute)
// =========================================================================
const themeToggle = document.getElementById("theme-toggle");
const themeText = document.getElementById("theme-text");
const themeIcon = document.getElementById("theme-icon");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const htmlElement = document.documentElement;
    const currentTheme = htmlElement.getAttribute("data-theme");
    
    let newTheme = "light";
    if (currentTheme === "light") {
      newTheme = "dark";
      themeText.textContent = "Light Mode";
      // Change SVG icon to Moon for dark mode
      themeIcon.innerHTML = `<path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/>`;
    } else {
      newTheme = "light";
      themeText.textContent = "Dark Mode";
      // Change SVG icon to Sun for light mode
      themeIcon.innerHTML = `<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.38.39-1.02 0-1.41zM7.05 18.01l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0z"/>`;
    }
    
    // Store current theme inside custom data attribute using setAttribute()
    htmlElement.setAttribute("data-theme", newTheme);
    
    // Alternatively, you can also use dataset:
    // htmlElement.dataset.theme = newTheme;
  });
}


// =========================================================================
// 4. YOUR TASK: CRUD Operations & Task Management (TO IMPLEMENT)
// =========================================================================
/**
 * Write your code below to handle dynamic task card operations!
 * 
 * Key Checklist for your JS Implementation:
 * 
 * [ ] Task Creation:
 *     - Listen to the "submit" event of '#task-form'.
 *     - Prevent default form action (event.preventDefault()).
 *     - Retrieve input title and select category.
 *     - Generate a unique ID (e.g. "task-" + Date.now()).
 *     
 * [ ] Dynamic Element Building:
 *     - Create the card div: document.createElement("div").
 *     - Set custom data attributes using setAttribute() or dataset:
 *         data-id, data-status, data-category.
 *     - Use document.createTextNode() to append text safely.
 *     - Construct the card structure using append() or appendChild().
 *     - Style dynamically (assign classes like 'task-card', 'badge', etc.).
 *     
 * [ ] Event Delegation:
 *     - DO NOT attach click listeners to each button during task creation.
 *     - Attach a SINGLE click listener to the parent container '#task-list'.
 *     - In the handler, check event.target to see if an Action button was clicked.
 *     - Use getAttribute() or dataset to read the card's details and execute:
 *         - Complete Task: toggles state, updates dataset.status = "completed" / "pending".
 *         - Delete Task: uses remove().
 *         - Edit Task: uses replaceWith() or prompt() to edit.
 * 
 * [ ] Practice DOM Methods:
 *     - Experiment with: append(), prepend(), before(), after(), replaceWith(), remove() 
 *       during addition or deletion or status change transitions!
 */

const taskForm = document.getElementById("task-form");
const taskListContainer = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");

// Write your code here...
