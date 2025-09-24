import React from 'react';
import { useParams, Link } from 'react-router-dom';

const topicsDetail: { [key: string]: string } = {
  '1': 'useState allows you to add state to functional components.',
  '2': 'useEffect allows you to perform side effects in functional components.',
  '3': 'useContext allows you to access global context values.',
  '4': 'useRef allows you to reference DOM elements or store mutable values.',
};

const TopicDetailPage: React.FC = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const detail = topicId ? topicsDetail[topicId] : 'Topic not found';

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Topic Detail</h1>
      <p>{detail}</p>
      <Link to="/">← Back to Topics</Link>
    </div>
  );
};

export default TopicDetailPage;
