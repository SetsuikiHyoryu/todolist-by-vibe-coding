package handlers

import (
	"encoding/json"
	"log"
	"net/http"
	"strconv"

	"todolist/server/db"
)

type createRequest struct {
	Title string `json:"title"`
}

type updateRequest struct {
	Title string `json:"title"`
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}

func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

func ListTodos(w http.ResponseWriter, r *http.Request) {
	todos, err := db.GetAll()
	if err != nil {
		log.Printf("ListTodos error: %v", err)
		writeError(w, http.StatusInternalServerError, "Failed to list todos")
		return
	}
	writeJSON(w, http.StatusOK, todos)
}

func CreateTodo(w http.ResponseWriter, r *http.Request) {
	var req createRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body")
		return
	}
	if req.Title == "" {
		writeError(w, http.StatusBadRequest, "Title is required")
		return
	}

	todo, err := db.Create(req.Title)
	if err != nil {
		log.Printf("CreateTodo error: %v", err)
		writeError(w, http.StatusInternalServerError, "Failed to create todo")
		return
	}
	writeJSON(w, http.StatusCreated, todo)
}

func UpdateTodo(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "Invalid ID")
		return
	}

	var req updateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request body")
		return
	}
	if req.Title == "" {
		writeError(w, http.StatusBadRequest, "Title is required")
		return
	}

	if err := db.Update(id, req.Title); err != nil {
		log.Printf("UpdateTodo error: %v", err)
		writeError(w, http.StatusInternalServerError, "Failed to update todo")
		return
	}
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func DeleteTodo(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "Invalid ID")
		return
	}

	if err := db.Delete(id); err != nil {
		log.Printf("DeleteTodo error: %v", err)
		writeError(w, http.StatusInternalServerError, "Failed to delete todo")
		return
	}
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func ToggleTodo(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeError(w, http.StatusBadRequest, "Invalid ID")
		return
	}

	todo, err := db.Toggle(id)
	if err != nil {
		log.Printf("ToggleTodo error: %v", err)
		writeError(w, http.StatusInternalServerError, "Failed to toggle todo")
		return
	}
	writeJSON(w, http.StatusOK, todo)
}
