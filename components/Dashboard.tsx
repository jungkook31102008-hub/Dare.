
import React, { useEffect, useState } from 'react';
import { UserProfile, AcademicField, Peer, ActiveTab, AcademicPost } from '../types';
import { ACADEMIC_FIELDS, MOCK_PEERS, MOCK_POSTS } from '../constants';
import { getAcademicRecommendations } from '../services/geminiService';

interface DashboardProps {
  user: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [fieldTheme, setFieldTheme] = useState<AcademicField>(ACADEMIC_FIELDS[0]);
  const [recommendations, setRecommendations] = useState<{ trendingTopics: string[], growthTips: string[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const theme = ACADEMIC_FIELDS.find(f => f.name === user.field) || ACADEMIC_FIELDS[0];
    setFieldTheme(theme);

    const fetchAiData = async () => {
      setLoading(true);
      const data = await getAcademicRecommendations(user.field, user.level);
      setRecommendations(data);
      setLoading(false);
    };

    fetchAiData();
  }, [user.field, user.level]);

  const filteredPeers = MOCK_PEERS.filter(p => p.field === user.field);
  const otherPeers = MOCK_PEERS.filter(p => p.field !== user.field);

  const getInitials = (first: string, last: string) => `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();

  const renderLogo = (small = false) => (
    <div className={`flex items-center justify-center bg-black rounded-2xl ${small ? 'w-10 h-10' : 'w-12 h-12'} shadow-lg shadow-black/10`}>
      <span className={`text-white font-bold ${small ? 'text-xl' : 'text-2xl'}`}>D</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fafafa] lg:pl-80 flex flex-col">
      {/* Sidebar Navigation (Desktop) */}
      <nav className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-80 border-r border-gray-100 p-10 z-30 bg-white">
        <div className="flex items-center gap-4 mb-16">
          {renderLogo(true)}
          <span className="font-bold text-2xl tracking-tighter">Dare</span>
        </div>

        <div className="space-y-3 flex-1">
          <NavButton icon="home" label="Feed" active={activeTab === 'home'} onClick={() => setActiveTab('home')} theme={fieldTheme} />
          <NavButton icon="search" label="Discover" active={activeTab === 'search'} onClick={() => setActiveTab('search')} theme={fieldTheme} />
          <NavButton icon="plus" label="Publish" active={activeTab === 'publish'} onClick={() => setActiveTab('publish')} theme={fieldTheme} />
          <NavButton icon="user" label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} theme={fieldTheme} />
        </div>

        <div className="pt-8 border-t border-gray-50 mt-auto">
           <div className="flex items-center gap-4">
              <div className={`w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-400 border border-white shadow-sm`}>
                {getInitials(user.firstName, user.lastName)}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold truncate text-black">{user.firstName} {user.lastName}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest truncate">{user.level}</p>
              </div>
           </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-gray-100 flex justify-around items-center py-5 px-6 z-50 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
        <NavButton icon="home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} mobile theme={fieldTheme} />
        <NavButton icon="search" active={activeTab === 'search'} onClick={() => setActiveTab('search')} mobile theme={fieldTheme} />
        <NavButton icon="plus" active={activeTab === 'publish'} onClick={() => setActiveTab('publish')} mobile theme={fieldTheme} />
        <NavButton icon="user" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} mobile theme={fieldTheme} />
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 lg:px-12 py-12 lg:py-20 pb-32">
        {activeTab === 'home' && (
          <div className="fade-in space-y-12">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
               <div>
                  <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter mb-3 text-black">Academic Feed.</h2>
                  <p className="text-gray-400 font-medium text-lg">Network activity in <span className={`${fieldTheme.secondaryColor} font-semibold underline decoration-2 underline-offset-4`}>{user.field}</span>.</p>
               </div>
            </header>
            
            <div className="space-y-8">
              {MOCK_POSTS.map(post => (
                <PostCard key={post.id} post={post} theme={fieldTheme} getInitials={getInitials} />
              ))}
            </div>

            {/* AI Insights Card */}
            <div className={`${fieldTheme.bgColor} rounded-[32px] p-8 sm:p-12 border border-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.02)]`}>
               <div className="flex items-center gap-3 mb-8">
                  <div className={`w-2 h-2 rounded-full ${fieldTheme.accentColor} animate-pulse`}></div>
                  <h3 className={`text-xl font-bold ${fieldTheme.secondaryColor} tracking-tight`}>Research Intelligence</h3>
               </div>
               {loading ? (
                 <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-white/50 rounded-full w-3/4"></div>
                    <div className="h-6 bg-white/50 rounded-full w-1/2"></div>
                 </div>
               ) : (
                 <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Trending Topics</p>
                      <ul className="space-y-4">
                        {recommendations?.trendingTopics.map((t, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-xs font-bold text-gray-300 mt-1">{i+1}</span>
                            <span className="text-lg font-bold text-gray-900">{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-white/50">
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Guidance</p>
                       <p className="text-lg italic font-medium text-gray-700 leading-relaxed">"{recommendations?.growthTips[0]}"</p>
                    </div>
                 </div>
               )}
            </div>
          </div>
        )}

        {activeTab === 'search' && (
          <div className="fade-in space-y-16">
            <header className="space-y-6">
              <h2 className="text-5xl font-bold tracking-tighter">Discover.</h2>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder={`Search peers in ${user.field}...`} 
                  className="w-full px-8 py-5 bg-white border border-gray-100 rounded-3xl focus:ring-2 focus:ring-black/5 focus:border-black outline-none text-gray-900 text-lg font-medium placeholder:text-gray-200 shadow-sm"
                />
                <div className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                </div>
              </div>
            </header>

            <section className="space-y-8">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Peers in your Discipline</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {filteredPeers.map(peer => <PeerCard key={peer.id} peer={peer} theme={fieldTheme} getInitials={getInitials} />)}
              </div>
            </section>

            <section className="space-y-8">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Other Fields</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherPeers.map(peer => <PeerCard key={peer.id} peer={peer} theme={fieldTheme} getInitials={getInitials} />)}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'publish' && (
          <div className="fade-in max-w-3xl mx-auto space-y-12">
            <header className="text-center space-y-2">
               <h2 className="text-5xl font-bold tracking-tighter">Publish.</h2>
               <p className="text-gray-400 font-medium">Share your research with the world.</p>
            </header>
            
            <div className="bg-white p-8 sm:p-12 rounded-[40px] border border-gray-100 shadow-lg shadow-gray-100 space-y-8">
               <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Title</label>
                  <input type="text" placeholder="Headline of your research..." className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-black/5 text-xl font-bold" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">Content</label>
                  <textarea rows={6} placeholder="Methodology, abstract, or findings..." className="w-full px-6 py-4 bg-gray-50 border-none rounded-3xl outline-none focus:ring-2 focus:ring-black/5 text-lg leading-relaxed font-medium resize-none"></textarea>
               </div>
               <button className="w-full py-5 bg-black text-white rounded-[24px] font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-all shadow-xl shadow-black/10">
                  Broadcast Findings
               </button>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="fade-in space-y-16">
            <div className="flex flex-col md:flex-row items-center gap-12 bg-white p-10 rounded-[40px] border border-gray-50 shadow-sm">
               <div className={`w-40 h-40 rounded-[32px] bg-gray-100 flex items-center justify-center text-4xl font-bold text-gray-300 border border-white shadow-inner`}>
                 {getInitials(user.firstName, user.lastName)}
               </div>
               <div className="text-center md:text-left flex-1">
                  <h2 className="text-5xl font-bold tracking-tighter mb-4">{user.firstName} {user.lastName}</h2>
                  <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
                     <span className={`px-5 py-2 rounded-full ${fieldTheme.bgColor} ${fieldTheme.secondaryColor} text-[10px] font-bold uppercase tracking-widest border border-white`}>{user.field}</span>
                     <span className="px-5 py-2 rounded-full bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest border border-gray-100">{user.level}</span>
                  </div>
                  <p className="text-gray-400 font-medium text-lg italic">{user.university}</p>
               </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {[
                 { label: 'Citations', value: '142' },
                 { label: 'Papers', value: '12' },
                 { label: 'Network', value: '890' },
                 { label: 'Rank', value: '#12' }
               ].map((stat, i) => (
                 <div key={i} className="bg-white border border-gray-100 p-8 rounded-[32px] text-center shadow-sm">
                   <p className="text-3xl font-bold mb-1">{stat.value}</p>
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{stat.label}</p>
                 </div>
               ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const NavButton = ({ icon, label, active, onClick, mobile, theme }: any) => {
  const icons: any = {
    home: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    search: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
    plus: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>,
    user: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  };

  if (mobile) {
    return (
      <button onClick={onClick} className={`p-4 transition-all ${active ? 'text-black' : 'text-gray-200'}`}>
        {icons[icon]}
      </button>
    );
  }

  return (
    <button onClick={onClick} className={`flex items-center gap-5 w-full p-4 rounded-2xl transition-all group ${active ? 'bg-black text-white shadow-xl shadow-black/5' : 'text-gray-300 hover:text-black hover:bg-gray-50'}`}>
      <span className="transition-transform group-hover:scale-110">{icons[icon]}</span>
      <span className="font-bold text-sm tracking-tight">{label}</span>
      {active && <div className={`ml-auto w-1.5 h-1.5 rounded-full ${theme.accentColor}`}></div>}
    </button>
  );
};

const PostCard = ({ post, theme, getInitials }: any) => (
  <div className="bg-white border border-gray-100 rounded-[32px] p-8 sm:p-10 hover:shadow-xl transition-all group relative overflow-hidden">
    <div className={`absolute top-0 right-0 w-32 h-32 ${theme.bgColor} opacity-20 rounded-bl-[100px] transition-transform group-hover:scale-110`}></div>
    <div className="flex items-center gap-4 mb-8">
      <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-300">
        {getInitials(post.author.split(' ')[0], post.author.split(' ')[1] || '')}
      </div>
      <div>
        <p className="text-sm font-bold text-black">{post.author}</p>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{post.authorUniversity}</p>
      </div>
    </div>
    <div className="space-y-4">
      <h3 className="text-2xl font-bold tracking-tight text-black group-hover:text-black transition-colors">{post.title}</h3>
      <p className="text-gray-500 font-medium leading-relaxed max-w-3xl">{post.content}</p>
    </div>
    <div className="flex items-center gap-8 pt-8 border-t border-gray-50 mt-8">
       <button className="text-[10px] font-bold uppercase tracking-widest text-gray-300 hover:text-black transition-colors">Cite ({post.likes})</button>
       <button className="text-[10px] font-bold uppercase tracking-widest text-gray-300 hover:text-black transition-colors">Discuss</button>
       <span className="text-[10px] font-bold text-gray-200 uppercase tracking-widest ml-auto">{post.timestamp}</span>
    </div>
  </div>
);

const PeerCard = ({ peer, theme, getInitials }: any) => (
  <div className="bg-white border border-gray-100 p-8 rounded-[32px] hover:shadow-lg transition-all group flex items-start gap-6">
    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-sm font-bold text-gray-300 border border-gray-100 group-hover:bg-gray-100 transition-all">
      {getInitials(peer.firstName, peer.lastName)}
    </div>
    <div className="flex-1 overflow-hidden">
      <p className="text-lg font-bold text-black truncate mb-1">{peer.firstName} {peer.lastName}</p>
      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest truncate mb-4">{peer.university}</p>
      <span className="text-[9px] font-bold uppercase tracking-widest px-3 py-1 bg-gray-50 text-gray-400 rounded-full border border-gray-100">{peer.level}</span>
    </div>
  </div>
);

export default Dashboard;
