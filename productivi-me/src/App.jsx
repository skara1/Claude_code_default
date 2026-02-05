import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// Pages
import Dashboard from './pages/Dashboard';
import Today from './pages/Today';
import Goals from './pages/Goals';
import Development from './pages/Development';
import Vision from './pages/Vision';
import Strengths from './pages/Strengths';
import Achievements from './pages/Achievements';
import Strategic from './pages/Strategic';
import BucketList from './pages/BucketList';
import Deadlines from './pages/Deadlines';
import Buzzer from './pages/Buzzer';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/today" element={<Today />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/development" element={<Development />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/strengths" element={<Strengths />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/strategic" element={<Strategic />} />
          <Route path="/bucketlist" element={<BucketList />} />
          <Route path="/deadlines" element={<Deadlines />} />
          <Route path="/buzzer" element={<Buzzer />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
