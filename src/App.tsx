import { ChatLayout } from "./components/ChatLayout";
import { useChat } from "./hooks/useChat";

function App() {
  const { messages, tasks, summaries, isLoading, error, sendMessage } = useChat();

  return (
    <ChatLayout
      messages={messages}
      tasks={tasks}
      summaries={summaries}
      isLoading={isLoading}
      error={error}
      onSend={sendMessage}
    />
  );
}

export default App;
