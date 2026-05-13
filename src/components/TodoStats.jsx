function TodoStats({ total, completed }) {
    const pending = total - completed;

    return (
        <div className="stats-grid">
            <div className="stat-card">
                <p>Total Tasks</p>
                <h3>{total}</h3>
            </div>

            <div className="stat-card">
                <p>Completed</p>
                <h3>{completed}</h3>
            </div>

            <div className="stat-card">
                <p>Pending</p>
                <h3>{pending}</h3>
            </div>
        </div>
    );
}

export default TodoStats;