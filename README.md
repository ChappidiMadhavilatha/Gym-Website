# PowerFlex — Single-page Gym Website

This is a simple single-page gym website built with HTML5, CSS3 and JavaScript.

Files:

- `index.html` — main page
- `styles.css` — styling
- `script.js` — small interactive behaviors

Quick start (Windows PowerShell):

```powershell
cd 'c:/Users/madha/OneDrive/Desktop/TASK-2/GYM'
# Open in default browser
start .\index.html
```

Notes:
- The site uses local JS only (no backend). The contact form simulates submission.
- A new `Realtime Demo` section simulates live occupancy, class feed, and trainer availability using client-side JavaScript. No server required.
- Modify content in `index.html` and styles in `styles.css` as needed.

Realtime notes:

- Click `Start Simulation` in the `Realtime` section to begin simulated updates.
- Click `Stop` to stop the simulation. The feed will show recent simulated events.
- To add a real backend later, replace the simulation in `script.js` with a WebSocket or SSE connection.
