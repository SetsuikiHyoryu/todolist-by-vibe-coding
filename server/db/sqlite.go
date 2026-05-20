package db

import (
	"database/sql"
	"os"
	"path/filepath"

	_ "modernc.org/sqlite"

	"todolist/server/models"
)

var DB *sql.DB

func Init(dbPath string) error {
	dir := filepath.Dir(dbPath)
	if err := os.MkdirAll(dir, 0755); err != nil {
		return err
	}

	var err error
	DB, err = sql.Open("sqlite", dbPath)
	if err != nil {
		return err
	}

	_, err = DB.Exec(`CREATE TABLE IF NOT EXISTS todos (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		title TEXT NOT NULL,
		completed INTEGER NOT NULL DEFAULT 0,
		created_at DATETIME DEFAULT CURRENT_TIMESTAMP
	)`)
	if err != nil {
		return err
	}

	_, err = DB.Exec("PRAGMA journal_mode=WAL")
	return err
}

func Close() {
	if DB != nil {
		DB.Close()
	}
}

func GetAll() ([]models.Todo, error) {
	rows, err := DB.Query("SELECT id, title, completed, created_at FROM todos ORDER BY created_at DESC")
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var todos []models.Todo
	for rows.Next() {
		var t models.Todo
		if err := rows.Scan(&t.ID, &t.Title, &t.Completed, &t.CreatedAt); err != nil {
			return nil, err
		}
		todos = append(todos, t)
	}
	if todos == nil {
		todos = []models.Todo{}
	}
	return todos, nil
}

func Create(title string) (models.Todo, error) {
	res, err := DB.Exec("INSERT INTO todos (title) VALUES (?)", title)
	if err != nil {
		return models.Todo{}, err
	}
	id, _ := res.LastInsertId()

	var t models.Todo
	err = DB.QueryRow("SELECT id, title, completed, created_at FROM todos WHERE id = ?", id).
		Scan(&t.ID, &t.Title, &t.Completed, &t.CreatedAt)
	if err != nil {
		return models.Todo{}, err
	}
	return t, nil
}

func Update(id int64, title string) error {
	_, err := DB.Exec("UPDATE todos SET title = ? WHERE id = ?", title, id)
	return err
}

func Delete(id int64) error {
	_, err := DB.Exec("DELETE FROM todos WHERE id = ?", id)
	return err
}

func Toggle(id int64) (models.Todo, error) {
	var t models.Todo
	err := DB.QueryRow("SELECT id, title, completed, created_at FROM todos WHERE id = ?", id).
		Scan(&t.ID, &t.Title, &t.Completed, &t.CreatedAt)
	if err != nil {
		return models.Todo{}, err
	}
	newCompleted := 0
	if t.Completed == 0 {
		newCompleted = 1
	}
	_, err = DB.Exec("UPDATE todos SET completed = ? WHERE id = ?", newCompleted, id)
	if err != nil {
		return models.Todo{}, err
	}
	t.Completed = newCompleted
	return t, nil
}
