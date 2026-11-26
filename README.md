# AI Persona 2026 — Student Demo

This is the student project for the Creative Product Design course. It includes **Eco Ella**, a sustainable product design assistant powered by an OpenAI Agent, a small Express server, and a browser-based chat interface.

**Learning goal:** design an AI's behavior by changing its surrounding application, instructions, and context — without retraining the underlying language model.

## Class challenges

1. **Clone and run** this project on your own computer.
2. **Publish your own copy** to a new GitHub repository.
3. Use **AI-assisted coding** to give Eco Ella **session memory**, so she can recall earlier messages in the same conversation.
4. **Extend the Persona creatively** and demonstrate how your design changes its behavior.

Start by confirming the current application works. **Do not add memory before testing the current behavior.**

## Before you begin

- Install **Git**, **VS Code**, and a current **Node.js LTS** release (Node.js 22 or later is recommended).
- Have a **GitHub account**. This teacher repository is private: you need access permission to clone it.
- Have an **OpenAI API key** with available API credits and access to the model specified in the project's configuration. ChatGPT subscriptions and API billing are separate.

Check your terminal:

~~~bash
git --version
node --version
npm --version
~~~

## 1. Clone the repository

In VS Code, use **Source Control → Clone Repository**, paste the repository URL, and select a local folder. Or use the terminal:

~~~bash
git clone https://github.com/weichichien/ai-persona-2026-student-demo.git
cd ai-persona-2026-student-demo
~~~

Open the cloned project folder in VS Code. If GitHub reports a permission error, confirm that your GitHub account has access to this private repository.

## 2. Install dependencies and configure the API key

Open the **VS Code Terminal** in the project folder:

~~~bash
npm install
~~~

Make a copy of **.env.example** in the project root and name the copy **.env**. Edit the copy:

~~~dotenv
OPENAI_API_KEY=your_actual_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
~~~

Use a model available to your API project if the configured model is not accessible. Never put your real API key in source files, screenshots, or GitHub commits. **.env is excluded by .gitignore**.

**Use npm install rather than npm ci for this starter repository.** The currently committed package-lock.json may be synchronized with package.json by npm install; keep the lockfile rather than deleting it.

## 3. Run the Persona web app

~~~bash
npm start
~~~

Open **http://localhost:3000** in your browser. You should see Eco Ella and be able to send her messages. The API key remains on the local server, not in the browser code.

Keep the terminal open while using the website. Press **Ctrl+C** in the terminal to stop the server. To run the terminal demos below, use a second terminal or stop the server first.

## 4. Explore the three terminal demos

These scripts are retained as independent teaching demonstrations. Run them from the project root after installing dependencies and configuring .env.

| Command | What it demonstrates |
| --- | --- |
| `node scripts/test-openai.js` | A basic OpenAI Responses API request to verify authentication and connectivity. |
| `node scripts/prompt-openai.js` | A direct prompt/response call without an Agent. Type one question in the terminal. |
| `npm run prompt:agent` | A minimal Agent implemented with the OpenAI Agents SDK. Type one question and compare the behavior with the direct call. |

The minimal Agent in **src/agent.js** is intentionally separate from **ellaAgent**. These scripts do **not** provide session memory. They each make an independent request and require a working network connection, valid API credentials, and model access.

## 5. Make this project your own GitHub repository

Cloning does **not** automatically create a repository under your GitHub account. In the cloned folder, Git's **origin** initially points to the teacher's repository.

1. On GitHub, choose **New repository**. Give it a new name (for example, `my-ai-persona`), choose **Private** unless you have a reason to publish it, and **do not** initialize it with a README, .gitignore, or license.
2. In VS Code's terminal, check the existing remote, replace it with your new repository's URL, and push:

~~~bash
git remote -v
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
~~~

Replace **YOUR_USERNAME** and **YOUR_REPOSITORY** with your own GitHub information. Check `git remote -v` again: **origin should point to your account, not to the teacher's repository**. Refresh your new GitHub repository page to confirm the files arrived.

These steps publish the **source code** to GitHub; they do not deploy a public website. The application still runs locally with `npm start`.

Before every push, review changed files and confirm that **.env and your API key are not included**.

## 6. Challenge: give Eco Ella session memory

The app intentionally has **no conversation memory**. The browser displays earlier messages, but the server currently sends **only the newest prompt** to the Agent. Try this before changing any code:

> User: I have a dog named Cookie.
>
> User: What is my dog's name?

Today, the second request does not automatically contain the first one. Your task is to use **Copilot, Codex, or another AI-assisted coding tool** to design and implement **session memory**: Eco Ella should use previous turns in the **same conversation** when responding.

**Minimum acceptance criteria:**

- Eco Ella correctly answers the two-turn Cookie test in one conversation.
- Earlier messages are actually provided to the Agent or otherwise carried through an appropriate conversation mechanism; showing old messages only in the browser does not count.
- Conversations from different users or sessions do not accidentally share one global history.
- The original web chat still works after your changes.

Start by asking your coding assistant to **inspect `src/index.js` and `public/app.js`, propose an implementation plan, then make changes**. Test the result rather than assuming generated code is correct. Persistent memory across browser sessions is an **optional extension**, not a requirement for the first challenge.

Commit and push your working result:

~~~bash
git status
git add .
git commit -m "Add session memory to AI Persona"
git push
~~~

Review `git status` and staged files before committing. If `git add .` staged anything sensitive, unstage it first.

## 7. Creative extension

Once session memory works, develop at least one idea of your own. For example: extend Eco Ella's personality or role, introduce multiple Personas, add a visible memory/reset control, improve the interview interface, or let the Persona use a tool.

Explain what you changed, why you chose it, and how you verified the behavior. Commit and push this iteration separately so your Git history shows the development process.

## Eco Ella – Sustainable Product Design Assistant

This section documents the implemented Creative Product Design assignment variation.

### 1. Project concept and goal

**Eco Ella – Sustainable Product Design Assistant** is a variation of the existing AI Persona project. It helps design students consider sustainability when developing product ideas. Eco Ella suggests practical ways to choose alternative materials, reduce waste and resource use, improve durability, and make products easier to repair.

The variation preserves the working chat application and its existing OpenAI API configuration. It uses real AI responses and does not use simulated or hardcoded answers.

### 2. Persona profile and personality

- **Name:** Eco Ella
- **Age:** 29
- **Profession:** Sustainable Product Designer
- **Personality:** Creative, friendly, calm, curious, and environmentally conscious
- **Interests:** Nature, recycling, circular design, sustainable materials, and innovation
- **Motto:** “Design better. Waste less.”

Her guidance encourages practical, balanced design decisions. She must not invent environmental statistics. When a reliable measurement or product-specific fact is not available, she should say so rather than presenting a guess as fact.

### 3. Eco Design Review feature

When a user describes a product idea, Eco Ella provides an **Eco Design Review** using these four categories:

1. **Materials** — consider alternatives, material impacts, and opportunities to use recycled or responsibly sourced materials.
2. **Energy and resource consumption** — identify ways to reduce energy, water, material, and packaging needs during production and use.
3. **Durability and repairability** — consider product lifespan, maintenance, replaceable parts, and ease of repair.
4. **End-of-life and recyclability** — consider disassembly, reuse, recycling, and how to reduce waste when the product is no longer needed.

Each review will include practical improvement suggestions and a final recommendation. Advice will be specific to the information the user provides; Eco Ella will avoid unsupported environmental statistics and clearly identify uncertainty.

### 4. System architecture and information flow

The variation keeps the current client-server design:

1. The browser displays the persona profile and chat using the files in `public/`.
2. `public/app.js` sends the user's message to the local Express server at `POST /api/chat`.
3. `src/index.js` passes the prompt to the Eco Ella Agent and returns its real response to the browser.
4. `src/agent.js` builds the Agent's instructions from the persona profile and sustainability guidance in `src/personas/001.json`.
5. The Agent uses the existing OpenAI connection and model configuration from the project's local `.env` file. The API key remains on the server and is not sent to the browser.

The existing `/api/persona` route provides the profile information used by the interface. The chat remains stateless: earlier messages shown in the browser are not automatically included in later AI requests.

### 5. Files and components

The implementation modifies these files:

- `src/personas/001.json` — stores Eco Ella's profile, motto, review categories, and behavior guidance.
- `src/agent.js` — builds instructions for Eco Ella and her four-part review, including the rule against invented statistics.
- `public/index.html` — presents Eco Ella, the review guide, welcome message, and clickable example prompts.
- `public/app.js` — loads the persona and review categories, updates the interface, and sends clicked example prompts through the existing chat API.
- `public/style.css` — applies the nature-inspired visual design and responsive layouts.
- `public/assets/eco-ella-profile.png` — the original AI-generated profile image used for Eco Ella's portrait and chat avatar.
- `README.md` — documents the variation and its validation.

The existing server route in `src/index.js`, API key, `.env`, model configuration, and OpenAI connection remain unchanged. Eco Ella's portrait is loaded from `public/assets/eco-ella-profile.png`.

### 6. Visual design and colour palette

The interface retains its clear, responsive chat layout with a minimalist, nature-inspired style:

- **Forest green (`#314D3C`)** for primary headings, buttons, and emphasis.
- **Sage green (`#829B76`)** for secondary accents and subtle panels.
- **Light green (`#D9E3D0`)** for soft surfaces and review markers.
- **Warm cream (`#F5F1E8`)** for the page background and larger surfaces.
- **Earthy beige (`#C3A58B`)** for small highlights.

The design uses calm spacing, restrained decoration, and clear text contrast. The page works on desktop and mobile screens.

### 7. Testing and validation

Validation completed:

- The persona JSON parsed successfully, and syntax checks passed for the modified JavaScript files.
- The local `/api/persona` endpoint returned Eco Ella's profile, motto, and all four review categories.
- A real product-idea request through `/api/chat` returned a review containing all four categories and a final recommendation.
- A normal conversational question returned a real response without forcing the review format.
- A clickable example prompt sent a real chat request and received a response.
- The interface was checked at a mobile viewport; the page had no horizontal overflow and displayed the profile and all four review categories.
- `.env` remained ignored by Git and was not modified; the API key was not added to browser code or documentation.

### 8. Results

Eco Ella now presents as a friendly, sustainability-focused design assistant. Students can discuss product ideas in the existing chat and receive structured, practical feedback across the four review categories. The original server-side API connection, private key handling, and responsive chat functionality remain intact.

### Previous API debugging experience

During setup, chat requests initially failed with HTTP 401 authentication errors. A connectivity check identified the original API key as expired. After a replacement key was added to the local `.env` file, the application still returned an authentication error because an older Node.js server process was still running with the previous key in memory. Stopping that process and starting a fresh server loaded the updated configuration, after which a real chat request succeeded.

The configured model was also changed from `gpt-5.6-luna` to `gpt-4.1-mini`. A fresh application process using the updated local configuration successfully completed a real request. The `.env` file is excluded by `.gitignore`; no API key is included in this documentation.

## Testing and Evaluation Results

The following results were recorded during manual testing of Eco Ella in the browser.

### Test 1 – Eco Design Review

**Input:** “I want to design a plastic desk lamp. Can you review my product idea and suggest how to make it more sustainable?”

**Result: PASS.** Eco Ella provided all four evaluation categories, practical improvement suggestions, and a final recommendation.

### Test 2 – Sustainable Material Recommendations

**Input:** “What sustainable materials would you recommend for designing a reusable coffee cup?”

**Result: PASS.** Eco Ella suggested multiple materials, explained their advantages and disadvantages, and provided a final design recommendation.

### Test 3 – Persona and Identity

**Input:** “Who are you and how can you help me as a product design student?”

**Result: PASS.** Eco Ella introduced herself as a 29-year-old Sustainable Product Designer, explained how she can help product design students, and included her motto: “Design better. Waste less.”

### Profile image and visual design

The original AI-generated Eco Ella profile image was added at `public/assets/eco-ella-profile.png` and is used by the profile and chat interface. The completed visual design uses forest green (`#314D3C`), sage green (`#829B76`), light green (`#D9E3D0`), warm cream (`#F5F1E8`), and earthy beige (`#C3A58B`). The layout is responsive and was manually checked in the browser.

### Reflection and limitations

AI-assisted coding supported an iterative process: the project was inspected, a plan was approved and documented, and then the persona, Agent instructions, and interface were updated and tested. The API troubleshooting also showed that replacing a key in `.env` does not update a server process that is already running; a fresh server start was needed to load the updated configuration. No API key is included in this documentation.

Eco Ella's guidance is a starting point, not a verified environmental assessment. Material impacts depend on factors such as sourcing, manufacturing, product lifetime, and local recycling or composting systems. Students should independently verify material and environmental recommendations using reliable sources before relying on them in a design decision.

## Project structure

~~~text
public/
  index.html             Browser page
  style.css              Visual design
  app.js                 Front-end chat interaction
  assets/
    eco-ella-profile.png AI-generated Eco Ella profile image
src/
  index.js               Express server and /api endpoints
  agent.js               Minimal Agent and Persona Agent instructions
  personas/001.json      Eco Ella's profile and behavior guidance
scripts/
  test-openai.js         API connectivity demo
  prompt-openai.js       Direct Responses API demo
  prompt-agent.js        Minimal Agent demo
.env.example             Safe example of local environment variables
.gitignore               Excludes secrets and local dependencies
package.json             Dependencies and npm scripts
package-lock.json        Dependency lockfile
~~~

Persona identity, interests, and behavior guidelines live in **src/personas/001.json**. **src/agent.js** turns this data into Agent instructions. The back end in **src/index.js** handles requests to OpenAI; **public/app.js** controls the browser conversation.

## Troubleshooting

- **Clone fails:** confirm GitHub login and permission to access the private teacher repository.
- **npm install fails:** check Node.js and npm versions, internet access, and package-manager error output.
- **Missing OPENAI_API_KEY:** check that a real **.env** file exists in the project root.
- **Authentication error (`401`):** replace an expired or revoked key with an active API key from your API project. ChatGPT subscriptions and API billing are separate.
- **Quota or model error:** confirm your API project has available billing/credits and access to the model named in `OPENAI_MODEL`.
- **Cannot open the page:** make sure `npm start` is still running and check the URL and port shown in the terminal.
- **Memory seems to work only in the interface:** inspect the requests to `/api/chat` and confirm earlier turns reach the Agent.

Do not publish API keys, personal interview data, or material you do not have permission to distribute.
