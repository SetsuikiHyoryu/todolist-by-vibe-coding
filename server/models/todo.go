package models

type Todo struct {
	ID        int64  `json:"id"`
	Title     string `json:"title"`
	Completed int    `json:"completed"`
	CreatedAt string `json:"created_at"`
}
