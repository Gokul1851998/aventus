import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ConfigProvider } from "./context/ConfigContext";
import Navbar from "./components/Navbar";
import DynamicPage from "./pages/DynamicPage";

// App.tsx
export default function App() {
  return (
    <ConfigProvider>
      <BrowserRouter>
        <Navbar /> {/* <--- Uses Navigation Config */}
        <Routes>
          <Route path="/" element={<DynamicPage />} />
          <Route path="/:pageId" element={<DynamicPage />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}