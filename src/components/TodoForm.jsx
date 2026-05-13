import { useState } from "react";

function TodoForm({ onAddTask }) {
    const [title, setTitle] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        const cleanTitle = title.trim();

        if (!cleanTitle) return;

        await onAddTask(cleanTitle);
        setTitle("");
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <div className="input-box">
                <span>+</span>

                <input
                    type="text"
                    placeholder="Add a new task..."
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />
            </div>

            <button type="submit">Add Task</button>
        </form>
    );
}

export default TodoForm;