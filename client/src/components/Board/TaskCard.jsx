import { Draggable } from '@hello-pangea/dnd';
import { Calendar, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import clsx from 'clsx';

const TaskCard = ({ task, index, onClick }) => {
    const priorityColors = {
        HIGH: 'bg-red-500/20 text-red-200 border-red-500/30',
        MEDIUM: 'bg-yellow-500/20 text-yellow-200 border-yellow-500/30',
        LOW: 'bg-blue-500/20 text-blue-200 border-blue-500/30',
    };

    const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== 'DONE';

    return (
        <Draggable draggableId={task._id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    onClick={() => onClick(task)}
                    className={clsx(
                        'p-4 mb-3 rounded-xl border cursor-pointer transition-all hover:shadow-lg group',
                        'bg-slate-800/50 backdrop-blur-sm border-slate-700/50',
                        snapshot.isDragging ? 'shadow-2xl ring-2 ring-indigo-500 rotate-2' : '',
                        isOverdue ? 'border-red-500/50' : ''
                    )}
                    style={provided.draggableProps.style}
                >
                    <div className="flex justify-between items-start mb-2">
                        <span className={clsx('text-xs px-2 py-1 rounded-full border font-medium', priorityColors[task.priority])}>
                            {task.priority}
                        </span>
                        {isOverdue && <AlertCircle size={16} className="text-red-400" />}
                    </div>
                    <h4 className="text-white font-medium mb-1 group-hover:text-indigo-300 transition-colors">{task.title}</h4>
                    {task.deadline && (
                        <div className="flex items-center text-slate-400 text-xs mt-2">
                            <Calendar size={12} className="mr-1" />
                            {format(new Date(task.deadline), 'MMM d')}
                        </div>
                    )}
                </div>
            )}
        </Draggable>
    );
};

export default TaskCard;
