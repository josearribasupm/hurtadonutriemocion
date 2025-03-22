import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        const { name, email, message } = req.body;

        // Here you would typically handle the form submission,
        // e.g., send an email or save to a database.

        // For now, we'll just return a success response.
        return res.status(200).json({ status: 'success', message: 'Message received!' });
    } else {
        // Handle any other HTTP method
        return res.setHeader('Allow', ['POST']).status(405).end(`Method ${req.method} Not Allowed`);
    }
}