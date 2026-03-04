import React from 'react';

type TeamMember = { name?: string; pos?: string; img?: string };
type TeamsProps = { members?: TeamMember[] };

const fallbackMembers = [
    { name: 'Sarah Jenkins', pos: 'Creative Director', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { name: 'Marcus Cole', pos: 'Lead Strategy', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { name: 'Elara Vane', pos: 'Head of Design', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
];

const Teams = ({ members }: TeamsProps) => {
    const teamMembers = (members && members.length > 0 ? members : fallbackMembers).filter((m) => (m.name || '').trim());
    return (
        <section className="py-24 bg-black border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 motion-enter transform-gpu will-change-transform will-change-[opacity]">
                <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-16 text-center text-stroke-purple">
                    The <span className="text-white">Brains</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {teamMembers.map((member, i) => (
                        <div key={i} className="group flex flex-col items-center hover-trigger cursor-none text-center">
                            <div className="w-56 h-56 rounded-full overflow-hidden border-2 border-white/20 group-hover:border-purple-600 transition-colors duration-500 mb-6">
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                />
                            </div>
                            <h3 className="text-3xl font-bold uppercase tracking-wider">{member.name}</h3>
                            <p className="text-purple-400 mt-2 uppercase tracking-widest text-sm">{member.pos}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Teams;
