# TechieAmigoes

A single-page startup frontend built with React and Vite. No backend, database, or routing library.

## Run

Use Node.js 22.12 or later. In this folder, run:

```sh
npm install
npm start
```

On Windows, fully close and reopen VS Code after installing Node.js so the terminal picks up the updated PATH. If your current PowerShell terminal cannot find npm, refresh its PATH:

```powershell
$env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
npm.cmd start
```

Use `npm.cmd` instead of `npm` if PowerShell blocks the npm.ps1 script.

Open the local URL printed in the terminal. Create a production build with `npm run build`; upload the generated `dist` folder to your static host.

## Edit

- `src/App.jsx`: page content, services, process, FAQs, and footer.
- `src/components/Header.jsx`: navigation, mobile menu, and theme toggle.
- `src/components/WebsitePreview.jsx`: interactive industry concepts in the hero. These are illustrative examples, not completed client projects.
- `src/components/ContactForm.jsx`: idea form with browser validation and email drafts.
- `src/styles.css`: all responsive styles.
- `public/`: logo and favicon.
- `index.html`: React's HTML entry point and page metadata.

React components use `.jsx` files so the HTML-like syntax is clear. The project form prepares an email addressed to techieamigoes@gmail.com using the visitor's email app, with a Gmail compose fallback. Visitors must press Send in their email app. Nothing is stored by the website. Direct submission without an email app would need an email service or backend.
