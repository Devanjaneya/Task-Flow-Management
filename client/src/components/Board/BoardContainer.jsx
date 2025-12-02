import { useState, useEffect } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import { Plus } from 'lucide-react';
import api from '../../utils/api';
import Column from './Column';
import Modal from '../UI/Modal';

const BoardContainer = () => {
    const [tasks, setTasks] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTask, setCurrentTask] = useState(null); // For edit mode
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'LOW',
        deadline: '',
        status: 'TODO'
    });

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get('/tasks');
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks', error);
        }
    };

    const onDragEnd = async (result) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        // Optimistic Update
        const newTasks = Array.from(tasks);
        const taskIndex = newTasks.findIndex((t) => t._id === draggableId);
        const task = newTasks[taskIndex];

        const updatedTask = { ...task, status: destination.droppableId };

        // Remove from old position
        // Note: Since we are just filtering by status in columns, we update the status locally
        // For real reordering within columns, we would need to manage order indices more strictly.
        // Here we just update the status and let the UI re-render based on status filtering.
        // But to support reordering, we should update the 'order' field.

        // Simple implementation: Update status locally
        newTasks[taskIndex] = updatedTask;
        setTasks(newTasks);

        try {
            await api.put(`/tasks/${draggableId}`, {
                status: destination.droppableId,
                // order: destination.index // Implement order logic if needed
            });
        } catch (error) {
            console.error('Failed to update task', error);
            fetchTasks(); // Rollback
        }
    };

    const handleCreateClick = () => {
        setCurrentTask(null);
        setFormData({
            title: '',
            description: '',
            priority: 'LOW',
            deadline: '',
            status: 'TODO'
        });
        setIsModalOpen(true);
    };

    const handleTaskClick = (task) => {
        setCurrentTask(task);
        setFormData({
            title: task.title,
            description: task.description || '',
            priority: task.priority,
            deadline: task.deadline ? task.deadline.split('T')[0] : '',
            status: task.status
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (currentTask) {
                const { data } = await api.put(`/tasks/${currentTask._id}`, formData);
                setTasks(tasks.map(t => t._id === data._id ? data : t));
            } else {
                const { data } = await api.post('/tasks', formData);
                setTasks([...tasks, data]);
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error('Failed to save task', error);
        }
    };

    const handleDelete = async () => {
        if (!currentTask) return;
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await api.delete(`/tasks/${currentTask._id}`);
                setTasks(tasks.filter(t => t._id !== currentTask._id));
                setIsModalOpen(false);
            } catch (error) {
                console.error('Failed to delete task', error);
            }
        }
    };

    const columns = [
        { id: 'TODO', title: 'To Do' },
        { id: 'IN_PROGRESS', title: 'In Progress' },
        { id: 'DONE', title: 'Done' },
    ];

    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">My Board</h2>
                <button
                    onClick={handleCreateClick}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium transition-colors shadow-lg shadow-indigo-500/30"
                >
                    <Plus size={20} />
                    New Task
                </button>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
                    {columns.map((col) => (
                        <Column
                            key={col.id}
                            title={col.title}
                            status={col.id}
                            tasks={tasks.filter((t) => t.status === col.id)}
                            onTaskClick={handleTaskClick}
                        />
                    ))}
                </div>
            </DragDropContext>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentTask ? 'Edit Task' : 'New Task'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-white"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-white h-24 resize-none"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Priority</label>
                            <select
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-white"
                            >
                                <option value="LOW">Low</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="HIGH">High</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Due Date</label>
                            <input
                                type="date"
                                value={formData.deadline}
                                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-white"
                            />
                        </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors"
                        >
                            {currentTask ? 'Save Changes' : 'Create Task'}
                        </button>
                        {currentTask && (
                            <button
                                type="button"
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg font-medium transition-colors border border-red-500/20"
                            >
                                Delete
                            </button>
                        )}
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default BoardContainer;
