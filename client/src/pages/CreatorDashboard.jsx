import React, { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

function CreatorDashboard() {

    const [description, setDescription] = useState("");
    const [assignedTo, setAssignedTo] = useState("");
    const [deadlineDate, setDeadlineDate] = useState("");
    const [deadlineTime, setDeadlineTime] = useState("");
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        try {

            const response = await api.get("/tasks");

            const submittedTasks = response.data.filter(
                (task) => task.status === "submitted"
            );

            setTasks(submittedTasks);

        } catch (error) {

            console.log(error);
        }
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const deadline =
            `${deadlineDate} ${deadlineTime}:00`;

        try {

            await api.post("/tasks/create", {
                description,
                created_by: localStorage.getItem("userId"),
                assigned_to: assignedTo,
                deadline
            });

            alert("Task Created Successfully");

            setDescription("");
            setAssignedTo("");
            setDeadlineDate("");
            setDeadlineTime("");

            fetchTasks();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed To Create Task"
            );
        }
    };

    const deleteTask = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await api.delete(
                `/tasks/delete/${id}`
            );

            alert("Task Deleted Successfully");

            fetchTasks();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed To Delete Task"
            );
        }
    };

    return (
        <div>

            <Navbar />

            <h1>Creator Dashboard</h1>

            <form onSubmit={handleSubmit}>

                <textarea
                    rows="10"
                    cols="80"
                    placeholder="Task Description"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                />

                <br /><br />

                <input
                    type="number"
                    placeholder="Assign To User ID"
                    value={assignedTo}
                    onChange={(e) =>
                        setAssignedTo(e.target.value)
                    }
                />

                <br /><br />

                <label>
                    Deadline Date
                </label>

                <br />

                <input
                    type="date"
                    value={deadlineDate}
                    onChange={(e) =>
                        setDeadlineDate(e.target.value)
                    }
                />

                <br /><br />

                <label>
                    Deadline Time
                </label>

                <br />

                <input
                    type="time"
                    value={deadlineTime}
                    onChange={(e) =>
                        setDeadlineTime(e.target.value)
                    }
                />

                <br /><br />

                <button type="submit">
                    Create Task
                </button>

            </form>

            <hr />

            <h2>Submitted Tasks</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Description</th>
                        <th>Deadline</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {tasks.map((task) => (

                        <tr key={task.id}>

                            <td>{task.id}</td>

                            <td>{task.description}</td>

                            <td>{task.deadline}</td>

                            <td>

                                <button
                                    className="delete-btn"
                                    onClick={() =>
                                        deleteTask(task.id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default CreatorDashboard;