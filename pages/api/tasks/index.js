import { supabase } from '../../../lib/supabase';

export default async function handler(req, res) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = session.user.id;

    if (req.method === 'GET') {
        const { data, error } = await supabase
            .from('tasks')
            .select('*')
            .eq('user_id', userId)
            .order('date', { ascending: true });

        if (error) return res.status(400).json({ error: error.message });
        return res.status(200).json(data);
    }

    if (req.method === 'POST') {
        const task = { ...req.body, user_id: userId, completed: false };
        const { data, error } = await supabase
            .from('tasks')
            .insert([task])
            .select();

        if (error) return res.status(400).json({ error: error.message });
        return res.status(201).json(data[0]);
    }

    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
}
