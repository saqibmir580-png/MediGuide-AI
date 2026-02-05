import { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import { uploadReport } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState(null); // 'success', 'error'
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setStatus(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        try {
            await uploadReport(file);
            setStatus('success');
            setTimeout(() => {
                navigate('/chat');
            }, 1500);
        } catch (error) {
            console.error(error);
            setStatus('error');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Welcome to MediGuide</h1>
                <p className="text-slate-500 mt-2">Upload your medical report safely and let AI analyze it securely.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Upload Card */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 h-fit">
                    <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                        <Upload className="w-5 h-5 text-primary" />
                        Upload Report
                    </h2>

                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-primary/50 transition-colors bg-slate-50/50">
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            accept=".pdf, .png, .jpg, .jpeg"
                            onChange={handleFileChange}
                        />

                        {!file ? (
                            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-primary">
                                    <FileText className="w-8 h-8" />
                                </div>
                                <span className="text-lg font-medium text-slate-700">Click to upload or drag & drop</span>
                                <span className="text-sm text-slate-400 mt-1">PDF, PNG, JPG (Max 10MB)</span>
                            </label>
                        ) : (
                            <div className="flex flex-col items-center relative">
                                <button
                                    onClick={() => { setFile(null); setStatus(null); }}
                                    className="absolute -top-2 -right-2 p-1 bg-slate-200 rounded-full hover:bg-slate-300 transition-colors"
                                >
                                    <X className="w-4 h-4 text-slate-600" />
                                </button>
                                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4 text-green-500">
                                    <CheckCircle className="w-8 h-8" />
                                </div>
                                <span className="text-lg font-medium text-slate-700">{file.name}</span>
                                <span className="text-sm text-slate-400 mt-1">Ready to upload</span>
                            </div>
                        )}
                    </div>

                    {status === 'error' && (
                        <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-2 text-sm">
                            <AlertCircle className="w-5 h-5" />
                            Upload failed. Please try again.
                        </div>
                    )}

                    {status === 'success' && (
                        <div className="mt-4 p-4 bg-green-50 text-green-600 rounded-lg flex items-center gap-2 text-sm">
                            <CheckCircle className="w-5 h-5" />
                            Upload successful! Redirecting to chat...
                        </div>
                    )}

                    <button
                        onClick={handleUpload}
                        disabled={!file || uploading || status === 'success'}
                        className="w-full mt-6 bg-primary text-white py-3 rounded-xl font-medium shadow-lg shadow-primary/20 hover:shadow-primary/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        {uploading ? (
                            <span className="flex items-center justify-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Analyzing...
                            </span>
                        ) : status === 'success' ? 'Analysis Complete' : 'Analyze Report'}
                    </button>
                </div>

                {/* Info Card */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/10">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4">How it works</h3>
                        <ul className="space-y-4">
                            {[
                                { icon: FileText, title: "Upload Report", desc: "Upload your doctor's PDF or image prescription." },
                                { icon: CheckCircle, title: "AI Analysis", desc: "Our AI extracts medicines, dosage, and instructions." },
                                { icon: Upload, title: "Get Guidance", desc: "Ask questions about food, timing, and precautions." }
                            ].map((step, idx) => (
                                <li key={idx} className="flex gap-4 items-start">
                                    <div className="bg-white p-2 rounded-lg shadow-sm text-primary">
                                        <step.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-900">{step.title}</h4>
                                        <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
