import React from 'react';
import { Link } from 'react-router-dom';

const topics = [
  { id: '1', name: 'useState' },
  { id: '2', name: 'useEffect' },
  { id: '3', name: 'useContext' },
  { id: '4', name: 'useRef' },
];

const TopicListPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>React Topics</h1>
      <ul>
        {topics.map((topic) => (
          <li key={topic.id}>
            <Link to={`/topic/${topic.id}`}>{topic.name}</Link>
          </li>
        ))}
        <li>
          <Link to={`/count`}>{'Counter'}</Link>
        </li>
      </ul>
    </div>
  );
};

export default TopicListPage;
