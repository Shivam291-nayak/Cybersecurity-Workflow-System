import React, { useEffect, useState } from "react";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";

function TrackingDashboard() {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        try {

            const response = await api.get("/tasks");

            setTasks(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed To Load Tasks");
        }
    };

    const calculateTimeTaken = (created, completed) => {

    if (!completed) {
        return "Not Completed";
    }

    const start = new Date(created);
    const end = new Date(completed);

    const diffMs = end - start;

    const days = Math.floor(
        diffMs / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (diffMs % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (diffMs % (1000 * 60 * 60))
        / (1000 * 60)
    );

    return `${days} days ${hours} hours ${minutes} minutes`;
};

const formatDate = (date) => {

    if (!date) {
        return "Pending";
    }

    return new Date(date).toLocaleString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }
    );
};

const getDeadlineStatus = (task) => {

    if (!task.deadline) {
        return "No Deadline";
    }

    if (!task.completed_at) {
        return "In Progress";
    }

    const deadline = new Date(task.deadline);
    const completed = new Date(task.completed_at);

    return completed <= deadline
        ? "On Time"
        : "Late";
};

return (
        <div>

            <h1 className="page-title">
                Workflow Tracking Dashboard
            </h1>

            <div className="dashboard-card">

                <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Status</th>
                        <th>Created Time</th>
                        <th>Accepted Time</th>
                        <th>Completed Time</th>
                        <th>Deadline</th>
                        <th>Deadline Status</th>
                        <th>Total Time Taken</th>
                    </tr>
                </thead>

                <tbody>

                    {tasks.map((task) => (

                        <tr key={task.id}>

                            <td>{task.id}</td>

                            <td><StatusBadge status={task.status} /></td>

                    <td>{formatDate(task.created_at)}</td>
                    <td>{formatDate(task.accepted_at)}</td>
                    <td>{formatDate(task.completed_at)}</td>
                    <td>{formatDate(task.deadline)}</td>
                    <td>{getDeadlineStatus(task)}</td>
                            <td>
                                {
                                    calculateTimeTaken(
                                        task.created_at,
                                        task.completed_at
                                    )
                                }
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

                </div>

        </div>
    );
}

export default TrackingDashboard;