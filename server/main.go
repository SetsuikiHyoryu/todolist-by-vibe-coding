package main

import (
	"log"
	"net/http"

	"todolist/server/db"
	"todolist/server/handlers"
)

func main() {
	if err := db.Init("data/todolist.db"); err != nil {
		log.Fatalf("Failed to init database: %v", err)
	}
	defer db.Close()

	mux := http.NewServeMux()

	mux.HandleFunc("GET /api/todos", handlers.ListTodos)
	mux.HandleFunc("POST /api/todos", handlers.CreateTodo)
	mux.HandleFunc("PUT /api/todos/{id}", handlers.UpdateTodo)
	mux.HandleFunc("DELETE /api/todos/{id}", handlers.DeleteTodo)
	mux.HandleFunc("PATCH /api/todos/{id}/toggle", handlers.ToggleTodo)

	mux.Handle("/", http.FileServer(http.Dir("../client")))

	log.Println("Server starting on http://localhost:8080")
	if err := http.ListenAndServe(":8080", mux); err != nil {
		log.Fatalf("Server failed: %v", err)
	}
}
