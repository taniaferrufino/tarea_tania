import { UserList } from "./components/UserList";

function App() {
  return (
    <div className="flex justify-center items-center h-svh flex-col gap-5">
      <h1 className="text-4xl mb-5">React + TS</h1>
      <UserList />
    </div>
  );
}

export default App;