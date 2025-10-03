
import React, { useState } from 'react';
import Header from '../components/Header';
import { Poll, PollOption } from '../types';

const initialPolls: Poll[] = [
  {
    id: 1,
    question: 'Ce gen muzical preferați să ascultați dimineața?',
    options: [
      { id: 1, text: 'Pop/Rock', votes: 120 },
      { id: 2, text: 'Clasic', votes: 45 },
      { id: 3, text: 'Electronic', votes: 78 },
      { id: 4, text: 'Latino', votes: 95 },
    ],
  },
  {
    id: 2,
    question: 'Care emisiune de seară este preferata voastră?',
    options: [
      { id: 1, text: 'Dezbaterea Zilei', votes: 210 },
      { id: 2, text: 'Povești de Noapte Bună', votes: 150 },
      { id: 3, text: 'Mix Non-Stop', votes: 180 },
    ],
  },
];

const PollsPage: React.FC = () => {
  const [polls, setPolls] = useState<Poll[]>(initialPolls);
  const [votedPolls, setVotedPolls] = useState<Set<number>>(new Set());

  const handleVote = (pollId: number, optionId: number) => {
    if (votedPolls.has(pollId)) return;

    setPolls(prevPolls =>
      prevPolls.map(poll => {
        if (poll.id === pollId) {
          return {
            ...poll,
            options: poll.options.map(option =>
              option.id === optionId ? { ...option, votes: option.votes + 1 } : option
            ),
          };
        }
        return poll;
      })
    );
    setVotedPolls(prevVotedPolls => new Set(prevVotedPolls).add(pollId));
  };

  return (
    <div>
      <Header title="Sondaje" subtitle="Opinia ta contează pentru noi!" />
      
      <div className="space-y-8">
        {polls.map((poll, index) => {
          const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);
          const hasVoted = votedPolls.has(poll.id);

          return (
            <div 
              key={poll.id} 
              className="bg-white/5 p-6 rounded-lg animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-bold font-headings mb-4">{poll.question}</h3>
              <div className="space-y-3">
                {poll.options.map(option => {
                  const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0;
                  return (
                    <div key={option.id}>
                      {hasVoted ? (
                        <div className="relative h-10 flex items-center justify-between px-3 text-white rounded overflow-hidden bg-gray-700 animate-fade-in">
                          <div
                            className="absolute top-0 left-0 h-full bg-gold-accent/50"
                            style={{ width: `${percentage}%` }}
                          ></div>
                          <span className="relative z-10 font-medium">{option.text}</span>
                          <span className="relative z-10 font-bold">{percentage.toFixed(1)}%</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleVote(poll.id, option.id)}
                          className="w-full text-left p-3 bg-gray-700 rounded hover:bg-gold-accent hover:text-marine-blue transition-colors font-medium"
                        >
                          {option.text}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {hasVoted && <p className="text-right text-sm text-gray-400 mt-3">{totalVotes} voturi totale</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PollsPage;