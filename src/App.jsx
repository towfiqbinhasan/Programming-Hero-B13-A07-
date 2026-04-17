import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useParams, Link } from 'react-router-dom';
import { Home, Clock, BarChart3, Plus, Phone, MessageSquare, Video, Info, Trash2, Archive, Moon, Filter, Edit } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const TimelineContext = createContext();

const friendsData = [
  {
    "id": 1,
    "name": "David Kim",
    "picture": "https://i.pravatar.cc/150?u=1",
    "email": "david.kim@example.com",
    "days_since_contact": 5,
    "status": "almost due",
    "tags": ["work", "tech"],
    "bio": "Senior Developer at AIUB. Great mentor for React.",
    "goal": 7,
    "next_due_date": "2026-04-20"
  },
  {
    "id": 2,
    "name": "Emma Wilson",
    "picture": "https://i.pravatar.cc/150?u=2",
    "email": "emma.w@gmail.com",
    "days_since_contact": 62,
    "status": "overdue",
    "tags": ["family"],
    "bio": "Former colleague, great mentor",
    "goal": 30,
    "next_due_date": "Feb 27, 2026"
  },
  {
    "id": 3,
    "name": "Lisa Nakamura",
    "picture": "https://i.pravatar.cc/150?u=3",
    "email": "lisa.n@design.com",
    "days_since_contact": 2,
    "status": "on-track",
    "tags": ["hobby", "design"],
    "bio": "Creative designer. Loves talking about UI systems.",
    "goal": 14,
    "next_due_date": "2026-04-29"
  },
  {
    "id": 4,
    "name": "James Wright",
    "picture": "https://i.pravatar.cc/150?u=4",
    "email": "james.w@outlook.com",
    "days_since_contact": 8,
    "status": "almost due",
    "tags": ["hobby", "travel"],
    "bio": "Photography expert and a great companion for tours.",
    "goal": 12,
    "next_due_date": "2026-04-22"
  },
  {
    "id": 5,
    "name": "Sarah Ahmed",
    "picture": "https://i.pravatar.cc/150?u=5",
    "email": "sarah.ahmed@aiub.edu",
    "days_since_contact": 1,
    "status": "on-track",
    "tags": ["work", "research"],
    "bio": "Research assistant focusing on machine learning and soil salinity.",
    "goal": 15,
    "next_due_date": "2026-05-01"
  },
  {
    "id": 6,
    "name": "Rahul Das",
    "picture": "https://i.pravatar.cc/150?u=6",
    "email": "rahul.das@tech.bd",
    "days_since_contact": 45,
    "status": "overdue",
    "tags": ["tech", "frontend"],
    "bio": "Laravel expert. Met at the Tizaraa interview session.",
    "goal": 30,
    "next_due_date": "2026-03-03"
  },
  {
    "id": 7,
    "name": "Maria Garcia",
    "picture": "https://i.pravatar.cc/150?u=7",
    "email": "m.garcia@global.com",
    "days_since_contact": 10,
    "status": "almost due",
    "tags": ["work", "management"],
    "bio": "Project manager. Loves Pareto charts and quality control.",
    "goal": 12,
    "next_due_date": "2026-04-19"
  },
  {
    "id": 8,
    "name": "Tanvir Hossain",
    "picture": "https://i.pravatar.cc/150?u=8",
    "email": "tanvir.h@gmail.com",
    "days_since_contact": 3,
    "status": "on-track",
    "tags": ["travel", "bike"],
    "bio": "Avid rider. Planning the Ladakh motorcycle trip together.",
    "goal": 7,
    "next_due_date": "2026-04-21"
  },
  {
    "id": 9,
    "name": "Chloe Bennett",
    "picture": "https://i.pravatar.cc/150?u=9",
    "email": "chloe.b@design.io",
    "days_since_contact": 25,
    "status": "overdue",
    "tags": ["design", "uiux"],
    "bio": "UI designer. Expert in Design System Thinking with AI.",
    "goal": 20,
    "next_due_date": "2026-04-12"
  },
  {
    "id": 10,
    "name": "Arif Rahman",
    "picture": "https://i.pravatar.cc/150?u=10",
    "email": "arif.rahman@udvash.com",
    "days_since_contact": 6,
    "status": "almost due",
    "tags": ["work", "teaching"],
    "bio": "Physics instructor at Udvash. Great at explaining mechanics.",
    "goal": 10,
    "next_due_date": "2026-04-21"
  },
  {
    "id": 11,
    "name": "Elena Rossi",
    "picture": "https://i.pravatar.cc/150?u=11",
    "email": "elena.rossi@travel.it",
    "days_since_contact": 4,
    "status": "on-track",
    "tags": ["travel", "hobby"],
    "bio": "Travel blogger. Shared tips for the Sylhet Alpha tour.",
    "goal": 14,
    "next_due_date": "2026-04-27"
  },
  {
    "id": 12,
    "name": "Sajid Islam",
    "picture": "https://i.pravatar.cc/150?u=12",
    "email": "sajid.i@computer.org",
    "days_since_contact": 90,
    "status": "overdue",
    "tags": ["tech", "aiub"],
    "bio": "Classmate. Worked together on the Pharmacy Management System.",
    "goal": 60,
    "next_due_date": "2026-02-15"
  },
  {
    "id": 13,
    "name": "Jessica Wu",
    "picture": "https://i.pravatar.cc/150?u=13",
    "email": "jess.wu@outlook.com",
    "days_since_contact": 2,
    "status": "on-track",
    "tags": ["hobby", "tech"],
    "bio": "Full-stack dev. Loves React, Tailwind, and Node.js.",
    "goal": 7,
    "next_due_date": "2026-04-22"
  },
  {
    "id": 14,
    "name": "Abir Hasan",
    "picture": "https://i.pravatar.cc/150?u=14",
    "email": "abir.hasan@roboment.com",
    "days_since_contact": 15,
    "status": "almost due",
    "tags": ["work", "robotics"],
    "bio": "Lead at Roboment Lab. Expert in digital electronics.",
    "goal": 20,
    "next_due_date": "2026-04-19"
  }
];

function App() {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeline, setTimeline] = useState([]);

  useEffect(() => {
    setFriends(friendsData);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const addLog = (friendName, type) => {
    
    const alreadyExists = timeline.find(
      (entry) => entry.friendName === friendName && entry.type === type
    );

    if (alreadyExists) {
      toast.error(`You have already added a ${type} with ${friendName}!`);
      return;
    }

    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      friendName,
      type,
    };
    setTimeline([newEntry, ...timeline]);
    toast.success(`${type} with ${friendName} added to timeline!`);
  };

  return (
    <TimelineContext.Provider value={{ timeline, addLog }}>
      <Router>
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-700">
          <Toaster />
          <nav className="bg-white border-b sticky top-0 z-50 px-6 py-4 flex justify-between items-center shadow-sm">
            <Link to="/" className="text-2xl font-black text-blue-900 flex items-center gap-2">
              <div className="w-8 h-8 bg-[#1a3a32] rounded flex items-center justify-center text-white italic">K</div>
              KeenKeeper
            </Link>
            <div className="flex gap-4 md:gap-6 items-center">
              <NavItem to="/" icon={<Home size={18}/>} label="Home" />
              <NavItem to="/timeline" icon={<Clock size={18}/>} label="Timeline" />
              <NavItem to="/stats" icon={<BarChart3 size={18}/>} label="Stats" />
            </div>
          </nav>

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage friends={friends} loading={loading} />} />
              <Route path="/friend/:id" element={<FriendDetail friends={friends} />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <footer className="bg-[#1a3a32] text-white py-12 px-6 mt-12">
            <div className="max-w-6xl mx-auto text-center">
              <h1 className="text-6xl font-bold mb-4">KeenKeeper</h1>
              <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-sm leading-relaxed">
                Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
              </p>

              <div className="mb-10">
                <h3 className="text-lg font-semibold mb-4">Social Links</h3>
                <div className="flex justify-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black cursor-pointer hover:bg-slate-200 transition">𝕀</div>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black cursor-pointer hover:bg-slate-200 transition">𝔽</div>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black cursor-pointer hover:bg-slate-200 transition font-bold text-lg">𝕏</div>
                </div>
              </div>

              <div className="border-t border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-4">
                <p>© 2026 KeenKeeper. All rights reserved.</p>
                <div className="flex gap-6">
                  <Link to="/" className="hover:text-white transition">Privacy Policy</Link>
                  <Link to="/" className="hover:text-white transition">Terms of Service</Link>
                  <Link to="/" className="hover:text-white transition">Cookies</Link>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </TimelineContext.Provider>
  );
}

const NavItem = ({to, icon, label}) => (
  <NavLink to={to} className={({isActive}) => `flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg text-sm font-bold transition-all ${isActive ? 'bg-emerald-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
    {icon} <span className="hidden sm:inline">{label}</span>
  </NavLink>
);

function HomePage({ friends, loading }) {
  if (loading) return (
    <div className="flex flex-col items-center justify-center h-96">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-emerald-600 mb-4"></div>
      <p className="text-slate-500 font-bold">Loading friends...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Friends to keep close in your life</h1>
        <p className="text-slate-500 max-w-2xl mx-auto mb-8">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
        <button className="bg-[#1a3a32] text-white px-6 py-3 rounded-md flex items-center gap-2 mx-auto font-bold hover:shadow-lg transition">
          <Plus size={20}/> Add a Friend
        </button>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <SummaryCard val={friends.length} label="Total Friends" />
          <SummaryCard val={friends.filter(f => f.status === 'on-track').length} label="On Track" />
          <SummaryCard val={friends.filter(f => f.status === 'overdue').length} label="Need Attention" />
          <SummaryCard val="12" label="Interactions" />
        </div>
      </section>

      <h2 className="text-2xl font-bold mb-6 text-[#1a3a32]">Your Friends</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {friends.map(friend => (
          <Link key={friend.id} to={`/friend/${friend.id}`} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:scale-105 transition-transform cursor-pointer block">
            <img src={friend.picture} alt={friend.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-slate-100" />
            <h3 className="font-bold text-lg text-slate-800">{friend.name}</h3>
            <p className="text-slate-400 text-xs mb-3">{friend.days_since_contact}d ago</p>
            <div className="flex flex-wrap justify-center gap-1 mb-4">
              {friend.tags.map(t => <span key={t} className="bg-emerald-50 text-emerald-700 text-[10px] px-2 py-1 rounded uppercase font-bold">{t}</span>)}
            </div>
            <StatusBadge status={friend.status} />
          </Link>
        ))}
      </div>
    </div>
  );
}

function FriendDetail({ friends }) {
  const { id } = useParams();
  const { addLog } = useContext(TimelineContext);
  const friend = friends.find(f => f.id === parseInt(id));

  if (!friend) return <NotFound />;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-8">
      <div className="w-full md:w-1/3 flex flex-col gap-4">
        <div className="bg-white p-8 rounded-2xl border shadow-sm text-center">
          <img src={friend.picture} className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-slate-50" />
          <h2 className="text-2xl font-bold mb-2">{friend.name}</h2>
          <div className="mb-4">
            <StatusBadge status={friend.status} />
          </div>
          <div className="flex justify-center mb-4">
            <span className="bg-emerald-50 text-emerald-700 text-xs px-3 py-1 rounded uppercase font-bold tracking-widest">
              {friend.tags[0]}
            </span>
          </div>
          <p className="text-slate-500 italic text-sm mb-2">"{friend.bio}"</p>
          <p className="text-slate-400 text-xs uppercase tracking-tighter">Preferred: email</p>
        </div>

        <div className="flex flex-col gap-2">
          <button className="bg-white border rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-slate-50 font-medium shadow-sm transition">
            <Clock size={18} /> Snooze 2 Weeks
          </button>
          <button className="bg-white border rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-slate-50 font-medium shadow-sm transition">
            <Archive size={18} /> Archive
          </button>
          <button className="bg-white border rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-red-50 text-red-500 border-red-100 font-medium shadow-sm transition">
            <Trash2 size={18} /> Delete
          </button>
        </div>
      </div>

      <div className="w-full md:w-2/3 flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-2xl border shadow-sm text-center">
            <h4 className="text-3xl font-bold text-[#1a3a32] mb-1">{friend.days_since_contact}</h4>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Days Since Contact</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm text-center">
            <h4 className="text-3xl font-bold text-[#1a3a32] mb-1">{friend.goal}</h4>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Goal (Days)</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm text-center">
            <h4 className="text-3xl font-bold text-[#1a3a32] mb-1">{friend.next_due_date}</h4>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Next Due</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border shadow-sm flex justify-between items-center relative">
          <div>
            <h3 className="text-[#1a3a32] font-bold text-lg mb-4 uppercase tracking-tighter">Relationship Goal</h3>
            <p className="text-slate-700">Connect every <span className="font-bold">30 days</span></p>
          </div>
          <button className="bg-slate-100 text-slate-700 px-4 py-1.5 rounded-md text-sm font-bold flex items-center gap-1 hover:bg-slate-200">
            Edit
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h3 className="text-[#1a3a32] font-bold text-lg mb-6 uppercase tracking-tighter">Quick Check-In</h3>
          <div className="grid grid-cols-3 gap-4">
            <button onClick={() => addLog(friend.name, 'Call')} className="flex flex-col items-center justify-center gap-2 py-6 bg-slate-50 border border-slate-100 rounded-xl hover:bg-emerald-50 hover:border-emerald-100 transition group">
              <Phone size={24} className="text-slate-800 group-hover:text-emerald-700" />
              <span className="font-bold text-slate-700">Call</span>
            </button>
            <button onClick={() => addLog(friend.name, 'Text')} className="flex flex-col items-center justify-center gap-2 py-6 bg-slate-50 border border-slate-100 rounded-xl hover:bg-emerald-50 hover:border-emerald-100 transition group">
              <MessageSquare size={24} className="text-slate-800 group-hover:text-emerald-700" />
              <span className="font-bold text-slate-700">Text</span>
            </button>
            <button onClick={() => addLog(friend.name, 'Video')} className="flex flex-col items-center justify-center gap-2 py-6 bg-slate-50 border border-slate-100 rounded-xl hover:bg-emerald-50 hover:border-emerald-100 transition group">
              <Video size={24} className="text-slate-800 group-hover:text-emerald-700" />
              <span className="font-bold text-slate-700">Video</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelinePage() {
  const { timeline } = useContext(TimelineContext);
  const [filter, setFilter] = useState('All');

  const filteredTimeline = filter === 'All' 
    ? timeline 
    : timeline.filter(item => item.type === filter);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold italic">Timeline</h2>
        <div className="flex items-center gap-2 bg-white border px-3 py-1 rounded-lg">
          <Filter size={16} className="text-slate-400" />
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="text-sm font-bold bg-transparent outline-none cursor-pointer"
          >
            <option value="All">All Interactions</option>
            <option value="Call">Calls</option>
            <option value="Text">Texts</option>
            <option value="Video">Videos</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredTimeline.length === 0 ? <p className="text-center text-slate-400 py-20">No entries found.</p> : 
          filteredTimeline.map(item => (
            <div key={item.id} className="bg-white p-5 rounded-2xl border flex items-center justify-between shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                  {item.type === 'Call' ? <Phone size={20} /> : item.type === 'Text' ? <MessageSquare size={20} /> : <Video size={20} />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{item.type} with {item.friendName}</h4>
                  <p className="text-xs text-slate-400 font-bold tracking-wider uppercase">{item.date}</p>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

function StatsPage() {
  const { timeline } = useContext(TimelineContext);

  const data = [
    { name: 'Call', value: timeline.filter(t => t.type === 'Call').length },
    { name: 'Text', value: timeline.filter(t => t.type === 'Text').length },
    { name: 'Video', value: timeline.filter(t => t.type === 'Video').length },
  ].filter(d => d.value > 0);

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6'];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-8">Friendship Analytics</h2>
      <div className="bg-white p-8 rounded-3xl border shadow-sm">
        <h3 className="text-lg font-bold mb-6 text-slate-700">Interaction Distribution</h3>
        {data.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-slate-400">Not enough data to show chart.</div>
        ) : (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}

const SummaryCard = ({val, label}) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center">
    <h3 className="text-3xl font-black text-[#1a3a32]">{val}</h3>
    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{label}</p>
  </div>
);

const StatusBadge = ({status}) => {
  const colors = { 'overdue': 'bg-red-500', 'almost due': 'bg-orange-400', 'on-track': 'bg-emerald-500' };
  return <div className={`${colors[status]} text-white text-[10px] px-3 py-1 rounded-full uppercase font-bold inline-block`}>{status}</div>;
};

function NotFound() {
  return <div className="p-24 text-center">
    <h1 className="text-7xl font-black text-slate-200">404</h1>
    <p className="text-slate-500 mb-6 font-bold uppercase tracking-widest">Page not found</p>
    <Link to="/" className="bg-[#1a3a32] text-white px-8 py-3 rounded-lg font-bold">Go Home</Link>
  </div>;
}

export default App;