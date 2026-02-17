
import { AcademicField, Peer, AcademicPost } from './types';

export const ACADEMIC_FIELDS: AcademicField[] = [
  { id: 'aero', name: 'Aerospace Engineering', category: 'Engineering', accentColor: 'bg-indigo-600', bgColor: 'bg-indigo-50', secondaryColor: 'text-indigo-900' },
  { id: 'med', name: 'Medicine', category: 'Medicine', accentColor: 'bg-rose-600', bgColor: 'bg-rose-50', secondaryColor: 'text-rose-900' },
  { id: 'cs', name: 'Computer Science', category: 'Computing', accentColor: 'bg-blue-600', bgColor: 'bg-blue-50', secondaryColor: 'text-blue-900' },
  { id: 'ai', name: 'Artificial Intelligence', category: 'Computing', accentColor: 'bg-violet-600', bgColor: 'bg-violet-50', secondaryColor: 'text-violet-900' },
  { id: 'ds', name: 'Data Science', category: 'Computing', accentColor: 'bg-cyan-600', bgColor: 'bg-cyan-50', secondaryColor: 'text-cyan-900' },
  { id: 'bio', name: 'Biology', category: 'Sciences', accentColor: 'bg-emerald-600', bgColor: 'bg-emerald-50', secondaryColor: 'text-emerald-900' },
  { id: 'chem', name: 'Chemistry', category: 'Sciences', accentColor: 'bg-teal-600', bgColor: 'bg-teal-50', secondaryColor: 'text-teal-900' },
  { id: 'phys', name: 'Physics', category: 'Sciences', accentColor: 'bg-blue-800', bgColor: 'bg-blue-50', secondaryColor: 'text-blue-900' },
  { id: 'math', name: 'Mathematics', category: 'Sciences', accentColor: 'bg-gray-800', bgColor: 'bg-gray-50', secondaryColor: 'text-gray-900' },
  { id: 'mech', name: 'Mechanical Engineering', category: 'Engineering', accentColor: 'bg-sky-700', bgColor: 'bg-sky-50', secondaryColor: 'text-sky-900' },
  { id: 'elec', name: 'Electrical Engineering', category: 'Engineering', accentColor: 'bg-yellow-600', bgColor: 'bg-yellow-50', secondaryColor: 'text-yellow-900' },
  { id: 'civil', name: 'Civil Engineering', category: 'Engineering', accentColor: 'bg-orange-700', bgColor: 'bg-orange-50', secondaryColor: 'text-orange-900' },
  { id: 'biomed', name: 'Biomedical Engineering', category: 'Engineering', accentColor: 'bg-pink-600', bgColor: 'bg-pink-50', secondaryColor: 'text-pink-900' },
  { id: 'bus', name: 'Business Administration', category: 'Business', accentColor: 'bg-slate-800', bgColor: 'bg-slate-50', secondaryColor: 'text-slate-900' },
  { id: 'econ', name: 'Economics', category: 'Business', accentColor: 'bg-green-700', bgColor: 'bg-green-50', secondaryColor: 'text-green-900' },
  { id: 'fin', name: 'Finance', category: 'Business', accentColor: 'bg-amber-600', bgColor: 'bg-amber-50', secondaryColor: 'text-amber-900' },
  { id: 'law', name: 'Law', category: 'Law', accentColor: 'bg-stone-800', bgColor: 'bg-stone-50', secondaryColor: 'text-stone-900' },
  { id: 'ir', name: 'International Relations', category: 'SocialSciences', accentColor: 'bg-blue-900', bgColor: 'bg-blue-50', secondaryColor: 'text-blue-900' },
  { id: 'psych', name: 'Psychology', category: 'SocialSciences', accentColor: 'bg-purple-600', bgColor: 'bg-purple-50', secondaryColor: 'text-purple-900' },
  { id: 'neuro', name: 'Neuroscience', category: 'Sciences', accentColor: 'bg-indigo-800', bgColor: 'bg-indigo-50', secondaryColor: 'text-indigo-900' },
  { id: 'arch', name: 'Architecture', category: 'Arts', accentColor: 'bg-neutral-800', bgColor: 'bg-neutral-50', secondaryColor: 'text-neutral-900' },
  { id: 'soc', name: 'Sociology', category: 'SocialSciences', accentColor: 'bg-red-700', bgColor: 'bg-red-50', secondaryColor: 'text-red-900' },
  { id: 'anth', name: 'Anthropology', category: 'SocialSciences', accentColor: 'bg-amber-800', bgColor: 'bg-amber-50', secondaryColor: 'text-amber-900' },
  { id: 'env', name: 'Environmental Science', category: 'Sciences', accentColor: 'bg-lime-700', bgColor: 'bg-lime-50', secondaryColor: 'text-lime-900' },
];

export const MOCK_PEERS: Peer[] = [
  { id: '1', firstName: 'Elena', lastName: 'Rossi', university: 'University of Bologna', level: 'Master\'s', field: 'Medicine', bio: 'Focusing on cardiovascular regenerative therapies.', researchFocus: 'Tissue Engineering' },
  { id: '2', firstName: 'Marcus', lastName: 'Chen', university: 'Stanford University', level: 'PhD', field: 'Computer Science', bio: 'Developing efficient algorithms for NLP.', researchFocus: 'NLP & Scalability' },
  { id: '3', firstName: 'Sarah', lastName: 'Abdel', university: 'Oxford University', level: 'Bachelor\'s', field: 'Business Administration', bio: 'Sustainable supply chain management.', researchFocus: 'Circular Economy' },
  { id: 'a1', firstName: 'Thomas', lastName: 'Wright', university: 'MIT', level: 'Master\'s', field: 'Aerospace Engineering', bio: 'Propulsion systems for deep space exploration.', researchFocus: 'Ion Thrusters' },
  { id: 'a2', firstName: 'Lara', lastName: 'Vogel', university: 'TU Delft', level: 'PhD', field: 'Aerospace Engineering', bio: 'Aerodynamic optimization of blended wing bodies.', researchFocus: 'CFD Analysis' },
];

export const MOCK_POSTS: AcademicPost[] = [
  { id: 'p1', author: 'Odina Akhmedova', authorUniversity: 'Embry Riddle', field: 'Aerospace Engineering', title: 'Supersonic Airfoil Optimization', content: 'Just finished the preliminary CFD analysis on our new supersonic airfoil design. The drag coefficient is lower than expected!', timestamp: '2h ago', likes: 24 },
  { id: 'p2', author: 'Thomas Wright', authorUniversity: 'MIT', field: 'Aerospace Engineering', title: 'New Ion Engine Prototype', content: 'Exciting results from the vacuum chamber test today. 15% efficiency gain over the previous iteration.', timestamp: '5h ago', likes: 56 },
];
