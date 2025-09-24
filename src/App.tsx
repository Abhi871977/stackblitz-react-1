import CountPage from './components/CountPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopicListPage from './components/TopicListPage';
import TopicDetailPage from './components/TopicDetailPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<TopicListPage />} />
      <Route path="/topic/:topicId" element={<TopicDetailPage />} />
      <Route path="/count" element={<CountPage />} />
    </Routes>
  );
}

export default App;
