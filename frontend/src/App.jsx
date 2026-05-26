export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-6">
          AI Deployment Platform
        </h1>

        <p className="text-gray-600 text-center mb-8">
          Paste your GitHub repository URL and deploy automatically.
        </p>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Project Name
            </label>
            <input
              type="text"
              placeholder="Enter project name"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              GitHub Repository URL
            </label>
            <input
              type="text"
              placeholder="https://github.com/user/repo"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <button className="w-full bg-black text-white py-3 rounded-xl text-lg font-semibold hover:opacity-90 transition">
            Analyze & Deploy
          </button>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Deployment Logs</h2>

          <div className="bg-black text-green-400 rounded-xl p-4 h-52 overflow-auto text-sm font-mono">
            <p>&gt; Waiting for deployment...</p>
          </div>
        </div>

        <div className="mt-6 p-4 border rounded-xl bg-gray-50">
          <p className="font-medium">Deployment URL</p>
          <p className="text-blue-600 mt-1">
            https://your-app.deployai.com
          </p>
        </div>
      </div>
    </div>
  );
}

