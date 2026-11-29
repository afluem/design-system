import { icon, viewSwitch } from "../lib.js";

export default {
  title: "Console/Views",
  globals: { layer: "console" },
};

export const ViewMenu = {
  parameters: {
    docs: {
      description: {
        story:
          "The view menu at the top of the sidebar: who is signed in, the two views with their G keys, Settings, the command menu, the shortcuts list and Log out.",
      },
    },
  },
  render:
    () => `<div style="width: 272px; display: grid; gap: 6px">${viewSwitch("Journeys", true)}<div class="af-menu" role="menu" aria-label="Acme">
<div class="af-menu-user"><b style="font-weight: 500">Ana Souza</b><span>ana@acme.example</span></div>
<hr>
<small>View</small>
<a class="af-menu-item" role="menuitemradio" aria-checked="true" href="#top">${icon("route")}Journeys<span><span class="af-kbd">G</span>then<span class="af-kbd">H</span></span></a>
<a class="af-menu-item" role="menuitemradio" aria-checked="false" href="#top">${icon("server")}Infrastructure<span><span class="af-kbd">G</span>then<span class="af-kbd">O</span></span></a>
<hr>
<a class="af-menu-item" role="menuitem" href="#top">${icon("settings")}Settings<span><span class="af-kbd">G</span>then<span class="af-kbd">S</span></span></a>
<a class="af-menu-item" role="menuitem" href="#top">${icon("command")}Command menu<span><span class="af-kbd">Cmd K</span></span></a>
<a class="af-menu-item" role="menuitem" href="#top">${icon("keyboard")}Keyboard shortcuts<span><span class="af-kbd">?</span></span></a>
<hr>
<a class="af-menu-item" role="menuitem" href="#top">${icon("logout")}Log out</a>
</div></div>`,
};

export const CommandMenu = {
  parameters: {
    docs: {
      description: {
        story:
          "One command menu searches both views. Results from the other view name it in the group heading.",
      },
    },
  },
  render:
    () => `<div class="af-command" role="dialog" aria-label="Command menu" style="width: 560px">
<div class="af-command-input">${icon("search")}<input value="welcome" aria-label="Search"><span class="af-kbd">Esc</span></div>
<div class="af-command-group" role="listbox" aria-label="Journeys"><small>Journeys</small>
<div class="af-command-item" role="option" aria-selected="true" tabindex="-1">${icon("route")}Welcome series<span><span class="af-status af-status--ok"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>Live</span></span></div>
</div>
<div class="af-command-group" role="listbox" aria-label="Templates"><small>Templates</small>
<div class="af-command-item" role="option" aria-selected="false" tabindex="-1">${icon("mail")}Welcome to Acme, {first_name}<span><span class="af-status af-status--info"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>In review</span></span></div>
</div>
<div class="af-command-group" role="listbox" aria-label="Messages"><small>Messages, Infrastructure</small>
<div class="af-command-item" role="option" aria-selected="false" tabindex="-1">${icon("inbox")}<span style="margin: 0; color: var(--af-color-ink); font-size: 13.5px">Welcome to Acme, Lena <span class="af-mono af-muted" style="font-size: 12px">lena@example.org</span></span><span><span class="af-status af-status--ok"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>250</span></span></div>
</div>
<div class="af-command-group" role="listbox" aria-label="Actions"><small>Actions</small>
<div class="af-command-item" role="option" aria-selected="false" tabindex="-1">${icon("chat")}Ask the agent about "welcome"<span><span class="af-kbd">C</span></span></div>
<div class="af-command-item" role="option" aria-selected="false" tabindex="-1">${icon("server")}Switch to Infrastructure<span><span class="af-kbd">G</span>then<span class="af-kbd">O</span></span></div>
</div>
</div>`,
};

export const ShortcutHint = {
  parameters: {
    docs: {
      description: {
        story:
          "Shown 400ms after G with no second key, at the bottom center of the content. It takes no pointer events and leaves when the sequence ends.",
      },
    },
  },
  render: () =>
    `<div class="af-shortcut-hint" role="status"><b>Go to</b><span><span class="af-kbd">H</span>Home</span><span><span class="af-kbd">R</span>Review</span><span><span class="af-kbd">A</span>Agent</span><span><span class="af-kbd">J</span>Journeys</span><span><span class="af-kbd">T</span>Templates</span><span><span class="af-kbd">C</span>Contacts</span><span><span class="af-kbd">O</span>Infrastructure</span><span><span class="af-kbd">S</span>Settings</span></div>`,
};

export const Densities = {
  parameters: {
    docs: {
      description: {
        story:
          "Journeys use comfortable rows (row-comfortable, 44px); Infrastructure uses dense rows (row-dense, 36px). viewShell sets the attribute on the shell.",
      },
    },
  },
  render: () =>
    `<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px"><div data-density="comfortable" style="display: grid; gap: 8px"><small class="af-mono af-muted">data-density="comfortable"</small><div class="af-table-box"><table class="af-table"><thead><tr><th>Journey</th><th class="af-num">Sent</th></tr></thead><tbody><tr><td>Welcome series</td><td class="af-num af-mono">1,650</td></tr><tr><td>Renewal reminders</td><td class="af-num af-mono">7,610</td></tr></tbody></table></div></div><div data-density="dense" style="display: grid; gap: 8px"><small class="af-mono af-muted">data-density="dense"</small><div class="af-table-box"><table class="af-table"><thead><tr><th>Journey</th><th class="af-num">Sent</th></tr></thead><tbody><tr><td>Welcome series</td><td class="af-num af-mono">1,650</td></tr><tr><td>Renewal reminders</td><td class="af-num af-mono">7,610</td></tr></tbody></table></div></div></div>`,
};
