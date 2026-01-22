import { useState } from 'react';
import TaskForm from './TaskForm';

export default function TaskItem({ task, onDelete, onUpdate, onToggle }) {
    const [isEditing, setIsEditing] = useState(false);

    const handleUpdate = (updatedData) => {
        onUpdate(task.id, updatedData);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <TaskForm
                initialData={task}
                onSubmit={handleUpdate}
                onCancel={() => setIsEditing(false)}
            />
        );
    }

    return (
        <div className={`flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border ${task.completed ? 'border-green-100 bg-green-50/30' : 'border-gray-100'} transition-all`}>
            <div className="pt-1">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id, !task.completed)}
                    className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
            </div>

            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h4 className={`text-lg font-semibold ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                        {task.title}
                    </h4>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsEditing(true)}
                            className="text-gray-400 hover:text-indigo-600 transition-colors"
                            title="تعديل"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                            </svg>
                        </button>
                        <button
                            onClick={() => onDelete(task.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors"
                            title="حذف"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>
                <p className={`text-sm mt-1 ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                    {task.description}
                </p>
                <div className="mt-2 flex items-center gap-3 text-xs font-medium text-gray-500">
                    <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {task.date}
                    </span>
                    <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {task.time}
                    </span>
                </div>
            </div>
        </div>
    );
}
