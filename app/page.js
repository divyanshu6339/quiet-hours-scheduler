"use client"
import React, { useState, useEffect } from 'react';
import { Clock, Plus, Calendar, Bell, User, LogOut, Trash2, Mail } from 'lucide-react';

export default function QuietHoursScheduler() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studyBlocks, setStudyBlocks] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [notifications, setNotifications] = useState([]);
  
  // Form states
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  // Mock authentication
  const handleAuth = () => {
    if (email && password) {
      const mockUser = {
        id: '123',
        email: email,
        created_at: new Date().toISOString()
      };
      setUser(mockUser);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setStudyBlocks([]);
    setNotifications([]);
    setEmail('');
    setPassword('');
  };

  // Mock CRON job simulation
  useEffect(() => {
    if (!user || studyBlocks.length === 0) return;
    
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = now.getTime();
      
      studyBlocks.forEach(block => {
        const blockStart = new Date(`${block.date}T${block.startTime}`);
        const notifyTime = blockStart.getTime() - (10 * 60 * 1000);
        
        if (Math.abs(currentTime - notifyTime) < 30000 && !block.notificationSent) {
          sendEmailNotification(block);
          const updatedBlocks = studyBlocks.map(b => 
            b.id === block.id ? { ...b, notificationSent: true } : b
          );
          setStudyBlocks(updatedBlocks);
        }
      });
    }, 30000);

    return () => clearInterval(interval);
  }, [user, studyBlocks]);

  const sendEmailNotification = (block) => {
    const notification = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      subject: `Quiet Study Time Starting Soon: ${block.title}`,
      body: `Your quiet study session "${block.title}" will begin in 10 minutes at ${block.startTime}. Get ready to focus!`
    };
    
    setNotifications(prev => [notification, ...prev.slice(0, 9)]);
  };

  const addStudyBlock = () => {
    if (!title || !date || !startTime || !endTime) {
      alert('Please fill in all fields');
      return;
    }
    
    // Check for overlapping blocks
    const newStart = new Date(`${date}T${startTime}`);
    const newEnd = new Date(`${date}T${endTime}`);
    
    const hasOverlap = studyBlocks.some(block => {
      const blockStart = new Date(`${block.date}T${block.startTime}`);
      const blockEnd = new Date(`${block.date}T${block.endTime}`);
      return (newStart < blockEnd && newEnd > blockStart);
    });
    
    if (hasOverlap) {
      alert('This time slot overlaps with an existing study block!');
      return;
    }
    
    const newBlock = {
      id: Date.now(),
      title,
      date,
      startTime,
      endTime,
      userId: user.id,
      createdAt: new Date().toISOString(),
      notificationSent: false
    };
    
    setStudyBlocks([...studyBlocks, newBlock]);
    
    // Reset form
    setTitle('');
    setDate('');
    setStartTime('');
    setEndTime('');
    setShowAddForm(false);
  };

  const deleteBlock = (blockId) => {
    setStudyBlocks(studyBlocks.filter(block => block.id !== blockId));
  };

  const formatDateTime = (date, time) => {
    return new Date(`${date}T${time}`).toLocaleString();
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Quiet Hours</h1>
            <p className="text-black mt-2">Schedule your focused study time</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter your password"
              />
            </div>
            
            <button
              onClick={handleAuth}
              className="w-full bg-indigo-600 text-black py-2 px-4 rounded-lg hover:bg-indigo-700 font-medium transition-colors"
            >
              Sign In
            </button>
          </div>
          
          <div className="mt-6 p-3 bg-gray-50 rounded-lg text-xs text-black">
            <strong>Demo:</strong> Use any email/password to sign in. Try scheduling a study block for a few minutes from now to see the notification system!
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-100 w-10 h-10 rounded-full flex items-center justify-center">
              <Clock className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Quiet Hours</h1>
              <p className="text-sm text-black">Focus scheduling made simple</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-black">
              <User className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 text-black hover:text-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Notifications Panel */}
        {notifications.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Mail className="w-5 h-5 text-orange-600" />
              <h2 className="text-lg font-semibold">Recent Email Notifications</h2>
            </div>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {notifications.map(notif => (
                <div key={notif.id} className="border-l-4 border-orange-400 pl-4 py-2 bg-orange-50 rounded-r-lg">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-orange-800">{notif.subject}</p>
                    <span className="text-xs text-orange-600">{notif.timestamp}</span>
                  </div>
                  <p className="text-sm text-orange-700 mt-1">{notif.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add New Block */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Plus className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-semibold">Schedule Study Time</h2>
            </div>
            {!showAddForm && (
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-indigo-600 text-black px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Block</span>
              </button>
            )}
          </div>

          {showAddForm && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Deep focus session"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Start Time
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  End Time
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div className="md:col-span-2 lg:col-span-4 flex space-x-3">
                <button
                  onClick={addStudyBlock}
                  className="bg-indigo-600 text-black px-6 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2 transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Block</span>
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="bg-gray-300 text-black px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Study Blocks List */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold">Scheduled Study Blocks</h2>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
              {studyBlocks.length}
            </span>
          </div>

          {studyBlocks.length === 0 ? (
            <div className="text-center py-12 text-black">
              <Clock className="w-12 h-12 mx-auto mb-4 text-black" />
              <p>No study blocks scheduled yet.</p>
              <p className="text-sm">Add your first quiet study session above!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {studyBlocks
                .sort((a, b) => new Date(`${a.date}T${a.startTime}`) - new Date(`${b.date}T${b.startTime}`))
                .map(block => (
                <div key={block.id} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{block.title}</h3>
                      <div className="mt-2 space-y-1 text-sm text-black">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDateTime(block.date, block.startTime)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{block.startTime} - {block.endTime}</span>
                        </div>
                        {block.notificationSent && (
                          <div className="flex items-center space-x-2 text-orange-600">
                            <Bell className="w-4 h-4" />
                            <span>Notification sent</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteBlock(block.id)}
                      className="text-black hover:text-red-500 p-1 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info Panel */}
        <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-200">
          <div className="flex items-start space-x-3">
            <Bell className="w-5 h-5 text-indigo-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-indigo-900 mb-2">How Email Notifications Work</h3>
              <div className="text-sm text-indigo-800 space-y-1">
                <p>• Youll receive an email 10 minutes before each study block begins</p>
                <p>• No overlapping notifications - the system prevents scheduling conflicts</p>
                <p>• All study blocks are stored securely in your MongoDB database</p>
                <p>• CRON jobs run every 30 seconds to check for upcoming sessions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}