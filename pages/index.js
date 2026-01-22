import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Home() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        checkUser();
        fetchTasks();
        requestNotificationPermission();

        // Set up reminder interval
        const interval = setInterval(checkReminders, 60000); // Check every minute
        return () => clearInterval(interval);
    }, []);

    const checkUser = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
            router.push('/login');
        }
    };

    const fetchTasks = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;

        const { data, error } = await supabase
            .from('tasks')
            .select('*')
            .eq('user_id', session.user.id)
            .order('date', { ascending: true })
            .order('time', { ascending: true });

        if (!error) setTasks(data || []);
        setLoading(false);
    };

    const addTask = async (taskData) => {
        const { data: { session } } = await supabase.auth.getSession();
        const { data, error } = await supabase
            .from('tasks')
            .insert([{ ...taskData, user_id: session.user.id, completed: false }])
            .select();

        if (!error) setTasks([...tasks, data[0]]);
    };

    const updateTask = async (id, updatedData) => {
        const { error } = await supabase
            .from('tasks')
            .update(updatedData)
            .eq('id', id);

        if (!error) {
            setTasks(tasks.map(t => t.id === id ? { ...t, ...updatedData } : t));
        }
    };

    const toggleTask = async (id, completed) => {
        const { error } = await supabase
            .from('tasks')
            .update({ completed })
            .eq('id', id);

        if (!error) {
            setTasks(tasks.map(t => t.id === id ? { ...t, completed } : t));
        }
    };

    const deleteTask = async (id) => {
        const { error } = await supabase
            .from('tasks')
            .delete()
            .eq('id', id);

        if (!error) {
            setTasks(tasks.filter(t => t.id !== id));
        }
    };

    const requestNotificationPermission = () => {
        if ('Notification' in window) {
            Notification.requestPermission();
        }
    };

    const checkReminders = () => {
        const now = new Date();
        const currentDate = now.toISOString().split('T')[0];
        const currentTime = now.toTimeString().slice(0, 5);

        tasks.forEach(task => {
            if (!task.completed && task.date === currentDate && task.time === currentTime) {
                new Notification('تذكير بالمهمة', {
                    body: task.title,
                    icon: '/favicon.ico'
                });
            }
        });
    };

    const completedCount = tasks.filter(t => t.completed).length;
    const totalCount = tasks.length;
    const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    return (
        <Layout>
            <div className="space-y-8">
                {/* Progress Tracker */}
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-800">إحصائيات الإنجاز</h2>
                        <span className="text-indigo-600 font-semibold">{completedCount} من {totalCount} مهام</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                        <div
                            className="bg-indigo-600 h-full transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <p className="text-gray-500 text-sm mt-3">
                        لقد أنجزت {Math.round(progress)}% من مهامك اليوم. استمر في العمل الرائع!
                    </p>
                </div>

                {/* Task Form */}
                <TaskForm onSubmit={addTask} />

                {/* Task List */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <span className="w-2 h-8 bg-indigo-600 rounded-full"></span>
                        قائمة المهام
                    </h2>
                    {loading ? (
                        <div className="text-center py-12 text-gray-500">جاري التحميل...</div>
                    ) : tasks.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl border-2 border-dashed border-gray-100 text-gray-400">
                            لا توجد مهام حالياً. ابدأ بإضافة واحدة!
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4">
                            {tasks.map(task => (
                                <TaskItem
                                    key={task.id}
                                    task={task}
                                    onDelete={deleteTask}
                                    onUpdate={updateTask}
                                    onToggle={toggleTask}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
