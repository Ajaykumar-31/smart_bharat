import ChatBox from "../components/chatbox";

export default function Chat() {
  return (
    <div className="w-full space-y-6">
      <div className="text-left">
        <p className="text-xs text-slate-500 mt-1">
          Get real-time answers about schemes, documentation requirements, and local civic processes.
        </p>
      </div>
      
      {/* Polished Chatbox Component */}
      <ChatBox />
    </div>
  );
}