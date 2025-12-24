'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Plus, X, AlertTriangle, CheckCircle, Shield } from 'lucide-react';

// Mock Data for Charts
const riskData = [
    { name: 'Mon', risk: 40 },
    { name: 'Tue', risk: 30 },
    { name: 'Wed', risk: 50 },
    { name: 'Thu', risk: 20 },
    { name: 'Fri', risk: 45 },
    { name: 'Sat', risk: 35 },
    { name: 'Sun', risk: 10 },
];
const pieData = [
    { name: 'Critical', value: 4, color: '#EF4444' },
    { name: 'High', value: 12, color: '#F59E0B' },
    { name: 'Medium', value: 8, color: '#10B981' },
];

export default function Dashboard() {
    const [issues, setIssues] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    // Form State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('Cloud Security');

    const fetchIssues = async () => {
        try {
            const res = await fetch('/api/issues');
            const json = await res.json();
            if (json.success) setIssues(json.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    const handleCreateIssue = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/issues', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, description, type, status: 'OPEN' }),
            });
            if (res.ok) {
                fetchIssues();
                setShowModal(false);
                setTitle('');
                setDescription('');
            }
        } catch (err) {
            alert('Failed to create issue');
        }
    };

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
                    <h3 className="text-gray-400 mb-2">Total Assets</h3>
                    <p className="text-3xl font-bold">1,240</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
                    <h3 className="text-gray-400 mb-2">Open Issues</h3>
                    <p className="text-3xl font-bold text-red-500">{issues.filter(i => i.status === 'OPEN').length}</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
                    <h3 className="text-gray-400 mb-2">Security Score</h3>
                    <p className="text-3xl font-bold text-primary">A+</p>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
                    <h3 className="text-gray-400 mb-2">Avg Fix Time</h3>
                    <p className="text-3xl font-bold">2.4 Days</p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl h-80">
                    <h3 className="text-lg font-semibold mb-4">Risk Over Time</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={riskData}>
                            <XAxis dataKey="name" stroke="#525252" />
                            <YAxis stroke="#525252" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#171717', borderColor: '#262626' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Line type="monotone" dataKey="risk" stroke="#00E5FF" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl h-80">
                    <h3 className="text-lg font-semibold mb-4">Current Risk Status</h3>
                    <div className="flex items-center justify-center h-full pb-8">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#171717', borderColor: '#262626' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Issues Section */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Active Issues</h3>
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-primary text-black px-4 py-2 rounded-lg font-bold text-sm hover:bg-cyan-400 transition flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> New Issue
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-black/20 text-gray-400 text-sm">
                            <tr className="text-left">
                                <th className="p-4">Title</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Created</th>
                            </tr>
                        </thead>
                        <tbody>
                            {issues.map((issue) => (
                                <tr key={issue.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition">
                                    <td className="p-4 font-medium">{issue.title}</td>
                                    <td className="p-4 text-gray-400">{issue.type}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${issue.status === 'OPEN' ? 'bg-red-500/10 text-red-500' :
                                                issue.status === 'IN_PROGRESS' ? 'bg-yellow-500/10 text-yellow-500' :
                                                    'bg-green-500/10 text-green-500'
                                            }`}>
                                            {issue.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-500 text-sm">
                                        {new Date(issue.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                            {issues.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-gray-500">No issues found. Create one to get started.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                    <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-2xl p-6 relative">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <h2 className="text-2xl font-bold mb-6">Create New Issue</h2>
                        <form onSubmit={handleCreateIssue} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-2 focus:border-primary focus:outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Type</label>
                                <select
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-2 focus:border-primary focus:outline-none"
                                >
                                    <option>Cloud Security</option>
                                    <option>Reteam Assessment</option>
                                    <option>VAPT</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-2 focus:border-primary focus:outline-none h-32"
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="w-full bg-primary text-black font-bold py-3 rounded-lg hover:bg-cyan-400 transition">
                                Create Issue
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
