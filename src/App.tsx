import { useState } from "react";

export default function UnixTimestampConverter() {
    const [timestamp, setTimestamp] = useState("");
    const [result, setResult] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const convertTimestamp = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch(
                `https://helloacm.com/api/unix-timestamp-converter/?cached&s=${timestamp}`
            );
            if (!response.ok) throw new Error("API request failed");
            const data = await response.text();
            setResult(data || "Unknown result");
        } catch (err: any) {
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800">
            <div className="bg-white p-6 rounded-2xl shadow-md w-96">
                <h1 data-testid="title" className="text-xl font-semibold text-center mb-4">
                    <a href="https://jaroslavmedek.cz" target="_blank"><img src="/jm_logo.svg" alt="Logo" className="w-12 h-12 mx-auto mb-2" width={48} height={48}/></a>
                    Unix Timestamp Converter
                </h1>
                <p data-testid="made-with-love" id="made-with-love">Made with love by <a href="https://jaroslavmedek.cz" target="_blank" data-testid="link-to-my-page" rel="noopener noreferrer">jaroslavmedek.cz</a></p>
                <input
                    type="string"
                    placeholder="Enter timestamp or date..."
                    value={timestamp}
                    onChange={(e) => setTimestamp(e.target.value)}
                    className="w-full p-2 border rounded mb-3"
                    data-testid="time-input"
                />
                <button
                    onClick={convertTimestamp}
                    disabled={!timestamp || loading}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    data-testid="convert-button"
                >
                    {loading ? "Converting..." : "Convert"}
                </button>

                {error && (
                    <p className="text-red-500 text-sm mt-3 text-center">{error}</p>
                )}

                {result && (
                    <div className="mt-4 text-center">
                        <p className="text-gray-600">Converted value:</p>
                        <p data-testid="result-text" className="font-mono text-lg mt-1">{result}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
