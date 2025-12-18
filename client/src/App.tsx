import Sidebar from "./components/Sidebar"
import { useDocument } from "./hooks/useDocument"
import DocEditor from "./pages/DocEditor"

function App() {
  const {doc} = useDocument();

  return (
    <main className="flex h-dvh w-dvw">  
      <Sidebar />
      {doc ? (
        <DocEditor document={doc} />
      ) : (
        <section>
          No document selected
        </section>
      )}
    </main>
  )
}

export default App
