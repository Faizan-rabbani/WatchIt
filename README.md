# 🚀 WatchIt

**WatchIt** is a lightweight CLI tool that automatically watches your JavaScript files and re-runs them whenever changes are detected — perfect for quick development loops without manual restarts.

---

## 🧠 Features

- 📁 Watches for file changes in the current directory
- 🔄 Automatically restarts your script on change, add, or delete
- ⏱ Debounced restarts to prevent excessive execution
- 🖥 Uses Node.js `child_process.spawn` with inherited output
- ✅ Simple CLI interface using [@caporal/core](https://github.com/mattallty/Caporal.js)

---

⚙️ Usage

watchit [filename]

Example:

watchit index.js

If no filename is provided, it defaults to index.js.

It watches all files in the current directory (.) for changes and restarts the script when any file is added, modified, or deleted.

---

🧪 Development
This tool uses the following packages:

@caporal/core — CLI command parser

lodash.debounce — Debounces restarts

chokidar — Efficient file watching

chalk — Colorful terminal output

Node.js built-in fs and child_process modules

---

🐞 Error Handling

If the specified file does not exist, WatchIt will display an error like:

Error: Could not find the file <filename>

---

📄 License
MIT License

---

💡 Future Ideas
Add support for other file types (e.g., TypeScript)

Custom watch paths via flags

Logging enhancements and timestamps

Restart on environment variable changes

---

🙌 Author

Made by Faizan 

---
