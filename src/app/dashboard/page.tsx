import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-purple-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">
          🎯 Real Agents Dashboard
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">🕹️ Orchestrator</h3>
            <p className="text-gray-300">Director and coordinator of all agents</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">👨‍💻 Developer</h3>
            <p className="text-gray-300">Writes and implements code</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">🎨 Designer</h3>
            <p className="text-gray-300">Creates UI/UX designs</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">🔍 Researcher</h3>
            <p className="text-gray-300">Gathers and analyzes information</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">🧪 Tester</h3>
            <p className="text-gray-300">Tests and validates code</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">🚀 Deployer</h3>
            <p className="text-gray-300">Deploys and monitors applications</p>
          </div>
        </div>

        <div className="mt-8 text-white text-center">
          <p className="text-lg">Welcome! You are logged in.</p>
          <p className="text-sm text-gray-400 mt-2">User ID: {userId}</p>
        </div>
      </div>
    </div>
  );
}
