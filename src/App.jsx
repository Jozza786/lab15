import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import ListPage from "./pages/ListPage";
import NewPage from "./pages/NewPage";
import EditPage from "./pages/EditPage";
import StatsPage from "./pages/StatsPage";
import BoardPage from "./pages/BoardPage";
import NewTaskPage from "./pages/NewTaskPage";
import TaskPage from "./pages/TaskPage";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          {/* Open Sprint Board by default instead of the combined page */}
          <Route path="/" element={<Navigate to="/board" replace />} />

          {/* Sprint Board routes */}
          <Route path="/board" element={<BoardPage />} />
          <Route path="/tasks/new" element={<NewTaskPage />} />
          <Route path="/tasks/:id" element={<TaskPage />} />

          {/* Study Planner routes */}
          <Route path="/sessions" element={<ListPage />} />
          <Route path="/new" element={<NewPage />} />
          <Route path="/edit/:id" element={<EditPage />} />
          <Route path="/stats" element={<StatsPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}