import { useState } from 'react';
import { Users, Plus, Lock, Globe, MessageCircle, TrendingUp } from 'lucide-react';
import { StudyGroup } from '../types';

interface StudyGroupsViewProps {
  groups: StudyGroup[];
}

export default function StudyGroupsView({ groups }: StudyGroupsViewProps) {
  const [activeGroup, setActiveGroup] = useState<StudyGroup | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4">
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Create Study Group</span>
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-200">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900">Your Groups</h3>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {groups.map((group) => (
              <button
                key={group.id}
                onClick={() => setActiveGroup(group)}
                className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                  activeGroup?.id === group.id ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{group.name}</h4>
                  {group.isPrivate ? (
                    <Lock className="w-4 h-4 text-gray-400" />
                  ) : (
                    <Globe className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 mb-2">{group.description}</p>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <Users className="w-3 h-3" />
                  <span>{group.memberCount} members</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        {activeGroup ? (
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{activeGroup.name}</h2>
                  <p className="text-gray-600">{activeGroup.description}</p>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{activeGroup.memberCount} members</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">127</p>
                  <p className="text-xs text-gray-600">Total Study Hours</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">43</p>
                  <p className="text-xs text-gray-600">Shared Resources</p>
                </div>
                <div className="bg-amber-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-amber-600">89%</p>
                  <p className="text-xs text-gray-600">Avg. Quiz Score</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">Group Chat</h3>
              </div>
              <div className="h-96 overflow-y-auto p-4 space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-blue-600">A</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">Alex Chen</span>
                      <span className="text-xs text-gray-500">2 hours ago</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      Hey everyone! Just finished the calculus quiz. Anyone want to review the answers together?
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-green-600">S</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">Sarah Kim</span>
                      <span className="text-xs text-gray-500">1 hour ago</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      I'm down! I struggled with question 7 about derivatives. Can someone explain that?
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-purple-600">M</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">Mike Johnson</span>
                      <span className="text-xs text-gray-500">30 min ago</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      Sure! For derivatives, remember the power rule: d/dx(x^n) = nx^(n-1). Want me to walk through it?
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Send
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Top Contributors</h3>
                <button className="text-sm text-blue-600 font-medium hover:text-blue-700">
                  View Leaderboard
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'Alex Chen', xp: 2450, rank: 1 },
                  { name: 'Sarah Kim', xp: 2180, rank: 2 },
                  { name: 'Mike Johnson', xp: 1920, rank: 3 },
                ].map((member) => (
                  <div key={member.rank} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {member.rank}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-500">{member.xp} XP</p>
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a study group</h3>
            <p className="text-gray-600">Choose a group from the list to view details and chat with members</p>
          </div>
        )}
      </div>
    </div>
  );
}
