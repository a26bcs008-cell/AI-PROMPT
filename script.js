
// ---------- Get HTML Elements ----------

const form = document.getElementById("promptForm");

const roleInput = document.getElementById("role");
const taskInput = document.getElementById("task");
const contextInput = document.getElementById("context");
const constraintsInput = document.getElementById("constraints");
const formatInput = document.getElementById("format");

const output = document.getElementById("output");
const status = document.getElementById("status");

const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const useSampleBtn = document.getElementById("useSampleBtn");

// Store the generated prompt.
let generatedPrompt = "";


// ---------- Generate Prompt ----------

form.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page.
    event.preventDefault();

    // Get the values entered by the student.
    const role = roleInput.value.trim();
    const task = taskInput.value.trim();
    const context = contextInput.value.trim();
    const constraints = constraintsInput.value.trim();
    const format = formatInput.value;

    // Check required fields.
    if (!role || !task) {
        alert("Please enter the AI Role and Task.");
        return;
    }

    // Create the prompt using the five fields.
    generatedPrompt = `ROLE:
Act as ${role}.

TASK:
${task}

CONTEXT:
${context || "Use the information provided in the task."}

CONSTRAINTS:
${constraints || "Provide an accurate, clear, and relevant response."}

OUTPUT FORMAT:
Present the response as ${format}.

FINAL INSTRUCTIONS:
- Explain concepts clearly and logically.
- Use relevant examples where appropriate.
- Avoid unnecessary repetition.
- If important information is missing, ask for clarification.
- Do not invent facts or sources.`;

    // Display the generated prompt.
    output.textContent = generatedPrompt;

    // Update the status and enable the copy button.
    status.textContent = "Generated";
    copyBtn.disabled = false;
    copyBtn.textContent = "Copy Prompt";

});


// ---------- Copy Prompt ----------

copyBtn.addEventListener("click", async function() {

    if (!generatedPrompt) {
        return;
    }

    try {

        // Copy the prompt to the clipboard.
        await navigator.clipboard.writeText(generatedPrompt);

        copyBtn.textContent = "Copied! ✓";

    } catch (error) {

        // Fallback for browsers that do not support
        // the Clipboard API.
        const textarea = document.createElement("textarea");

        textarea.value = generatedPrompt;
        document.body.appendChild(textarea);

        textarea.select();
        document.execCommand("copy");

        textarea.remove();

        copyBtn.textContent = "Copied! ✓";
    }

    // Restore the original button text.
    setTimeout(function() {
        copyBtn.textContent = "Copy Prompt";
    }, 2000);

});


// ---------- Clear All Fields ----------

clearBtn.addEventListener("click", function() {

    // Clear all form fields.
    form.reset();

    // Remove the generated prompt.
    generatedPrompt = "";

    // Display the default output message.
    output.innerHTML = `
        <div class="placeholder">
            <span class="placeholder-icon">✧</span>
            <h3>Your prompt will appear here</h3>
            <p>
                Fill in the five fields and click
                Generate Prompt to get started.
            </p>
        </div>
    `;

    // Reset the status and copy button.
    status.textContent = "Ready";
    copyBtn.disabled = true;
    copyBtn.textContent = "Copy Prompt";

});


// ---------- Sample Prompt ----------

useSampleBtn.addEventListener("click", function() {

    // Fill the form with a sample academic prompt.
    roleInput.value = "Experienced computer science professor";

    taskInput.value =
        "Explain the working of a binary search algorithm.";

    contextInput.value =
        "I am a college student learning data structures and algorithms.";

    constraintsInput.value =
        "Use simple English, explain the logic step by step, and include a Python code example.";

    formatInput.value =
        "Well-structured sections with headings";

    // Scroll to the form.
    roleInput.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Inform the student that the sample is ready.
    status.textContent = "Sample loaded";

});
