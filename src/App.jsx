import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/reactQuery";
import Index from "./components/QueryClientProvider/Index";

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Index />
      </QueryClientProvider>
    </>
  );
}

export default App;
