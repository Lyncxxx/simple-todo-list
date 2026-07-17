# 📝 TO DO

A modern and responsive To Do application built with **HTML**, **CSS**, and **Vanilla JavaScript**.

🔗 **Live Demo:** https://lyncxxx.github.io/simple-todo-list/

The application allows users to create, complete, delete, and persist tasks using the browser's Local Storage, providing a simple but functional task management experience.

---

## 📸 Preview

![Preview](images/preview.png)

---

## ✨ Features

- ✅ Add new tasks
- ✅ Mark tasks as completed
- ✅ Delete tasks
- ✅ Reset all tasks with a confirmation modal
- ✅ Tasks are automatically saved using Local Storage
- ✅ Tasks persist after refreshing the page
- ✅ Live clock and current date
- ✅ Add tasks by pressing **Enter**
- ✅ Smooth task creation animation
- ✅ Responsive and modern UI
- ✅ Font Awesome icons

---

## 🛠️ Built With

- HTML5
- CSS3
- JavaScript (ES6)
- Local Storage API
- Font Awesome

---

## 📚 What I Learned

This project helped me practice several important JavaScript concepts, including:

- DOM Manipulation
- Event Listeners
- Local Storage
- Arrays and Objects
- Dynamic Rendering
- CSS Animations
- Modal Implementation
- Responsive Layouts
- Code Organization
- State Management

---

## 📂 Project Structure

```
.
├── images/
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🚀 How It Works

The application stores all tasks inside a JavaScript array.

Whenever a task is added, removed, or completed:

1. The task array is updated.
2. The array is saved to **Local Storage**.
3. The interface is rendered again from the updated data.

This approach keeps the UI synchronized with the application's state.

---

## 💾 Local Storage

Tasks are stored using the browser's Local Storage.

Example:

```javascript
[
    {
        "id": 175278483,
        "text": "Study JavaScript",
        "completed": false
    }
]
```

This means tasks remain available even after closing or refreshing the browser.

---

## 🎨 Design

The interface was inspired by modern glassmorphism and minimal dashboard designs.

Main colors:

| Color | Hex |
|-------|------|
| Background | `#0F172A` |
| Card | `#1E293B` |
| Success | `#22C55E` |
| Danger | `#EF4444` |
| Text | `#F8FAFC` |

Font:

- **Inter**

Icons:

- **Font Awesome**

---

## ⚙️ Future Improvements

- Edit existing tasks
- Filter tasks (All / Active / Completed)
- Drag and drop task ordering
- Dark/Light mode
- Task due dates
- Categories
- Search functionality
- Statistics (completed tasks)

---

## 📥 Installation

Clone the repository:

```bash
git clone https://github.com/your-username/todo.git
```

Open **index.html** in your browser.

No additional dependencies are required.

---

## 📄 License

This project is open source and available under the MIT License.