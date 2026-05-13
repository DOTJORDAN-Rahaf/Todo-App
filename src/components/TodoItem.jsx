import { useState } from "react";

function TodoItem({ task, onEditTask, onToggleTask, onDeleteTask }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(task.title);

    const handleSave = async () => {
        const cleanTitle = editedTitle.trim();

        if (!cleanTitle) return;

        await onEditTask(task.id, cleanTitle);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditedTitle(task.title);
        setIsEditing(false);
    };

    return (
        <div className={`todo-item ${task.completed ? "done" : ""}`}>
            <div className="todo-main">
                <button
                    className={`check-btn ${task.completed ? "checked" : ""}`}
                    onClick={() => onToggleTask(task.id, !task.completed)}
                >
                    {task.completed ? "✓" : ""}
                </button>

                {isEditing ? (
                    <input
                        className="edit-input"
                        value={editedTitle}
                        onChange={(event) => setEditedTitle(event.target.value)}
                    />
                ) : (
                    <div>
                        <h4>{task.title}</h4>
                        <p>{task.completed ? "Completed" : "In progress"}</p>
                    </div>
                )}
            </div>

            <div className="todo-actions">
                {isEditing ? (
                    <>
                        <button className="save-btn" onClick={handleSave}>
                            Save
                        </button>

                        <button className="cancel-btn" onClick={handleCancel}>
                            Cancel
                        </button>
                    </>
                ) : (
                    <button className="edit-btn" onClick={() => setIsEditing(true)}>
                        Edit
                    </button>
                )}

                <button className="delete-btn" onClick={() => onDeleteTask(task.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TodoItem;