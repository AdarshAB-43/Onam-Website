import React, { useState, useEffect } from 'react';
import { ChevronRight, Calendar, MapPin, Users, Shirt, Home, Clock } from 'lucide-react';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Countdown timer to Sep 03, 2025, 9:00 AM IST
  useEffect(() => {
    const targetDate = new Date('2025-09-03T09:00:00+05:30').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const sections = [
    { id: 'home', title: 'Home', icon: Home },
    { id: 'schedule', title: 'Schedule', icon: Calendar },
    { id: 'dresscode', title: 'Dress Code', icon: Shirt },
    { id: 'venue', title: 'Venue', icon: MapPin },
    { id: 'coordinators', title: 'Coordinators', icon: Users }
  ];

  const FloatingElements = () => (
    <>
      {/* Floating Flowers */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`flower-${i}`}
          className="absolute animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        >
          <div className="w-4 h-4 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-70"></div>
        </div>
      ))}
      
      {/* Floating Petals */}
      {[...Array(12)].map((_, i) => (
        <div
          key={`petal-${i}`}
          className="absolute animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}
        >
          <div className="w-2 h-2 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full opacity-60"></div>
        </div>
      ))}
      
      {/* Glowing Lamps */}
      {[...Array(4)].map((_, i) => (
        <div
          key={`lamp-${i}`}
          className="absolute animate-pulse"
          style={{
            left: `${20 + (i * 20)}%`,
            bottom: '10px',
            animationDelay: `${i * 0.5}s`
          }}
        >
          <div className="w-3 h-6 bg-gradient-to-t from-yellow-400 to-orange-400 rounded-full opacity-80 shadow-lg shadow-yellow-300"></div>
        </div>
      ))}
    </>
  );

  const MaveliCharacter = () => (
    <div className="relative">
      <div className="w-32 h-32 mx-auto mb-6 relative animate-bounce">
        {/* Maveli Face */}
        <div className="w-24 h-24 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full mx-auto relative border-4 border-yellow-400">
          {/* Crown */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <div className="w-16 h-8 bg-gradient-to-r from-yellow-400 to-gold-500 rounded-t-full border-2 border-yellow-500"></div>
            <div className="w-2 h-2 bg-red-500 rounded-full absolute top-1 left-1/2 transform -translate-x-1/2"></div>
          </div>
          
          {/* Eyes */}
          <div className="absolute top-6 left-4">
            <div className="w-2 h-2 bg-black rounded-full animate-blink"></div>
          </div>
          <div className="absolute top-6 right-4">
            <div className="w-2 h-2 bg-black rounded-full animate-blink"></div>
          </div>
          
          {/* Mustache */}
          <div className="absolute top-10 left-1/2 transform -translate-x-1/2">
            <div className="w-8 h-2 bg-gray-800 rounded-full"></div>
          </div>
          
          {/* Smile */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <div className="w-4 h-2 border-b-2 border-black rounded-b-full"></div>
          </div>
        </div>
        
        {/* Waving Hand */}
        <div className="absolute -right-4 top-8 animate-wiggle">
          <div className="w-6 h-6 bg-amber-200 rounded-full"></div>
        </div>
      </div>
      
      {/* Flower Circle Animation */}
      <div className="absolute inset-0 animate-spin-slow">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-gradient-to-r from-pink-400 to-red-400 rounded-full"
            style={{
              left: `${50 + 40 * Math.cos((i * 2 * Math.PI) / 8)}%`,
              top: `${50 + 40 * Math.sin((i * 2 * Math.PI) / 8)}%`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );

  const CountdownTimer = () => (
    <div className="bg-gradient-to-r from-orange-400 to-red-400 p-6 rounded-2xl shadow-2xl mb-8">
      <h3 className="text-white text-center font-bold text-lg mb-4 flex items-center justify-center gap-2">
        <Clock className="w-5 h-5" />
        Celebration Countdown
      </h3>
      <div className="grid grid-cols-4 gap-4 text-center">
        {[
          { value: timeLeft.days, label: 'Days' },
          { value: timeLeft.hours, label: 'Hours' },
          { value: timeLeft.minutes, label: 'Minutes' },
          { value: timeLeft.seconds, label: 'Seconds' }
        ].map(({ value, label }) => (
          <div key={label} className="bg-white bg-opacity-20 rounded-xl p-3">
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-xs text-white opacity-80">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="text-center">
      <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 via-red-400 to-pink-400 bg-clip-text text-transparent mb-4 animate-pulse">
        CSE Thiruvonam
      </h1>
      <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-8">
        Utsav 2025
      </h2>
      
      <div className="text-2xl text-amber-800 font-semibold mb-8 bg-white bg-opacity-60 inline-block px-6 py-2 rounded-full">
        📅 September 03, 2025
      </div>
      
      <CountdownTimer />
      <MaveliCharacter />
      
      <button
        onClick={() => setCurrentSection('schedule')}
        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto"
      >
        Start Celebration <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );

  const SchedulePage = () => (
    <div>
      <h2 className="text-4xl font-bold text-center mb-8 text-amber-800">📅 Event Schedule</h2>
      <div className="space-y-6">
        {[
          {
            time: '9:00 AM – 9:30 AM',
            event: 'Pookalam (Flower Carpet)',
            description: 'Create beautiful traditional flower arrangements',
            color: 'from-pink-400 to-rose-400'
          },
          {
            time: '9:30 AM – 10:00 AM',
            event: 'Thiruvathira (Dance)',
            description: 'Traditional Kerala dance performance',
            color: 'from-purple-400 to-indigo-400'
          },
          {
            time: '10:00 AM – 12:30 PM',
            event: 'Traditional Games',
            description: 'Fun-filled traditional games and competitions',
            color: 'from-green-400 to-teal-400'
          }
        ].map((item, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${item.color} p-6 rounded-2xl shadow-lg text-white transform hover:scale-105 transition-all duration-300`}
          >
            <h3 className="text-xl font-bold mb-2">{item.time}</h3>
            <h4 className="text-2xl font-semibold mb-2">{item.event}</h4>
            <p className="text-lg opacity-90">{item.description}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-8 bg-white bg-opacity-80 p-6 rounded-2xl">
        <h3 className="text-2xl font-bold text-amber-800 mb-4">🎮 Traditional Games Details:</h3>
        <div className="space-y-4 text-gray-700">
          {[
            {
              name: 'Musical Chair',
              description: 'Chairs are arranged and music is played. If there are 8 chairs and 9 participants, one person will be left out when the music stops. The person without a chair is eliminated each round.'
            },
            {
              name: 'Sundari kku Pottu Vekkal',
              description: 'A poster of a girl\'s face is displayed. The player\'s eyes are tied with a shawl, and they must try to place a bindi in the correct position on the face.'
            },
            {
              name: 'Mingle',
              description: 'A group of players moves slowly in a circle while music plays. When the music stops, a number is announced. Players must quickly form groups of that number. Those unable to form a group are eliminated.'
            },
            {
              name: 'Vadam Vali (Tug of War)',
              description: 'A rope is given with one team on each side. There is a marking point. The team that pulls the rope past the marking wins.'
            }
          ].map((game, index) => (
            <div key={index} className="bg-gradient-to-r from-yellow-100 to-orange-100 p-4 rounded-xl">
              <h4 className="font-bold text-lg text-amber-800 mb-2">{game.name}</h4>
              <p className="text-gray-600">{game.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const DressCodePage = () => (
    <div className="text-center">
      <h2 className="text-4xl font-bold mb-8 text-amber-800">👗 Dress Code</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-r from-pink-400 to-rose-400 p-8 rounded-2xl text-white shadow-lg">
          <div className="text-6xl mb-4">👸</div>
          <h3 className="text-2xl font-bold mb-4">For Girls</h3>
          <p className="text-lg">Traditional Kerala saree / Kurti with ethnic touch</p>
          <p className="text-sm opacity-80 mt-2">(optional)</p>
        </div>
        <div className="bg-gradient-to-r from-blue-400 to-indigo-400 p-8 rounded-2xl text-white shadow-lg">
          <div className="text-6xl mb-4">🤴</div>
          <h3 className="text-2xl font-bold mb-4">For Boys</h3>
          <p className="text-lg">Veshti with shirt or kurta</p>
          <p className="text-sm opacity-80 mt-2">(optional)</p>
        </div>
      </div>
      <div className="mt-8 text-amber-800 text-lg bg-white bg-opacity-60 p-4 rounded-xl">
        ✨ Traditional attire adds to the festive spirit! ✨
      </div>
    </div>
  );

  const VenuePage = () => (
    <div className="text-center">
      <h2 className="text-4xl font-bold mb-8 text-amber-800">📍 Venue</h2>
      <div className="bg-gradient-to-r from-teal-400 to-cyan-400 p-12 rounded-2xl text-white shadow-lg">
        <div className="text-8xl mb-6">🏢</div>
        <h3 className="text-4xl font-bold mb-4">H Block</h3>
        <p className="text-xl">Main venue for all celebrations</p>
      </div>
      <div className="mt-8 bg-yellow-100 p-6 rounded-2xl border-2 border-yellow-300">
        <p className="text-amber-800 text-lg font-semibold">
          📢 Updates will be provided if any changes occur
        </p>
      </div>
    </div>
  );

  const CoordinatorsPage = () => (
    <div className="text-center">
      <h2 className="text-4xl font-bold mb-8 text-amber-800">👥 Event Coordinators</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-r from-emerald-400 to-teal-400 p-8 rounded-2xl text-white shadow-lg">
          <div className="text-6xl mb-4">👩‍💼</div>
          <h3 className="text-2xl font-bold">Divya J</h3>
          <p className="text-lg opacity-90 mt-2">Event Coordinator</p>
        </div>
        <div className="bg-gradient-to-r from-orange-400 to-red-400 p-8 rounded-2xl text-white shadow-lg">
          <div className="text-6xl mb-4">👨‍💼</div>
          <h3 className="text-2xl font-bold">Adarsh AB</h3>
          <p className="text-lg opacity-90 mt-2">Event Coordinator</p>
        </div>
      </div>
      {/* <div className="mt-8 text-amber-800 text-lg bg-white bg-opacity-60 p-4 rounded-xl">
        Feel free to reach out for any queries! 📞
      </div> */}
    </div>
  );

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home': return <HomePage />;
      case 'schedule': return <SchedulePage />;
      case 'dresscode': return <DressCodePage />;
      case 'venue': return <VenuePage />;
      case 'coordinators': return <CoordinatorsPage />;
      default: return <HomePage />;
    }
  };

  const nextSection = () => {
    const currentIndex = sections.findIndex(s => s.id === currentSection);
    const nextIndex = (currentIndex + 1) % sections.length;
    setCurrentSection(sections[nextIndex].id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-200 via-yellow-200 to-red-200 relative overflow-hidden">
      <FloatingElements />
      
      {/* Navigation */}
      <nav className="bg-white bg-opacity-90 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-center gap-2">
            {sections.map(({ id, title, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setCurrentSection(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  currentSection === id
                    ? 'bg-gradient-to-r from-orange-400 to-red-400 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-orange-100 hover:text-orange-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{title}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          {renderCurrentSection()}
          
          {/* Next Button */}
          {currentSection !== 'coordinators' && (
            <div className="text-center mt-12">
              <button
                onClick={nextSection}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto"
              >
                Next <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-400 to-teal-400 text-white text-center py-6 relative z-10">
        <p className="text-xl font-semibold">Happy Onam 🌸✨</p>
        <p className="text-sm opacity-80 mt-1">CSE Thiruvonam Utsav 2025</p>
      </footer>
    </div>
  );
}

export default App;