import { supabase } from '../../../lib/supabase';

export default async function handler(req, res) {
    const { id } = req.query;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.method === 'PUT') {
        const { error } = await supabase
            .from('tasks')
            .update(req.body)
            .eq('id', id);

        if (error) return res.status(400).json({ error: error.message });
        return res.status(200).json({ success: true });
    }

    if (req.method === 'DELETE') {
        const { error } = await supabase
            .from('tasks')
            .delete()
            .eq('id', id);

        if (error) return res.status(400).json({ error: error.message });
        return res.status(200).json({ success: true });
    }

    res.setHeader('Allow', ['PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
}
