import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';

const Column = ({ title, status, tasks, onTaskClick }) => {
    return (
        <div className="flex flex-col w-80 shrink-0">
            <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="font-semibold text-slate-300 flex items-center gap-2">
                    {title}
                    <span className="bg-slate-800 px-2 py-0.5 rounded-full text-xs text-slate-400">
                        {tasks.length}
                    </span>
                </h3>
            </div>

            <Droppable droppableId={status}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`flex-1 bg-slate-900/50 rounded-2xl p-4 border border-slate-800/50 transition-colors ${snapshot.isDraggingOver ? 'bg-slate-800/50 border-indigo-500/30' : ''
                            }`}
                    >
                        {tasks.map((task, index) => (
                            <TaskCard key={task._id} task={task} index={index} onClick={onTaskClick} />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
};

export default Column;
