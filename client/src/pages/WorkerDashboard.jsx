import React, { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";

function WorkerDashboard() {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        try {

            const response = await api.get("/tasks");

            const acceptedTasks = response.data.filter(
                (task) => task.status === "accepted"
            );

            setTasks(acceptedTasks);

        } catch (error) {

            console.log(error);

            alert("Failed To Load Tasks");
        }
    };

    const completeTask = async (id) => {

        try {

            await api.post(`/tasks/complete/${id}`);

            alert("Task Completed");

            fetchTasks();

        } catch (error) {

            console.log(error);

            alert("Failed To Complete Task");
        }
    };

    const formatDate = (date) => {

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

    return (
        <div>

            <Navbar />

            <h1>Worker Dashboard</h1>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Deadline</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {tasks.map((task) => (

                        <tr key={task.id}>

                            <td>{task.id}</td>

                            <td>{task.description}</td>

                            <td>  <StatusBadge status={task.status} /></td>
                            <td>
                                 {
                                 task.deadline
                                 ? formatDate(task.deadline)
                                 : "Not Set"
                                 }
                            </td>

                            <td>

                                <button
                                    className="complete-btn"
                                    onClick={() =>
                                        completeTask(task.id)
                                    }
                                >
                                    Complete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default WorkerDashboard;