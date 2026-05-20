import './components/theme-toggle.js'
import './components/todo-form.js'
import './components/todo-filter.js'
import './components/todo-item.js'
import './components/todo-list.js'
import './components/todo-app.js'
import { store } from './store.js'
import { initTheme } from './theme.js'

initTheme()

const app = document.querySelector('todo-app')
store.loadTodos().catch((err) => console.error('Failed to load todos:', err))
