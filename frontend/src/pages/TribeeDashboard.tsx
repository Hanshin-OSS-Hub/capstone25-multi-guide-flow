import React, { useState } from "react";

const TribeeDashboard: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState("home");

  // 샘플 여행 일정 데이터
  const itineraries = [
    {
      id: 1,
      title: "서울 3일 힐링 여행",
      date: "2025.10.15 - 10.17",
      emoji: "🏙️",
      progress: 100,
      budget: "350,000원",
      companion: "친구",
      days: "3일",
    },
    {
      id: 2,
      title: "부산 바다 여행",
      date: "2025.11.05 - 11.07",
      emoji: "🌊",
      progress: 60,
      budget: "420,000원",
      companion: "혼자",
      days: "3일",
    },
    {
      id: 3,
      title: "제주도 자연 탐방",
      date: "2025.12.01 - 12.04",
      emoji: "🏝️",
      progress: 30,
      budget: "580,000원",
      companion: "가족",
      days: "4일",
    },
  ];

  const popularDestinations = [
    { name: "제주도", emoji: "🏝️", count: "1,234건" },
    { name: "강릉", emoji: "🌊", count: "892건" },
    { name: "전주", emoji: "🍜", count: "756건" },
    { name: "경주", emoji: "🏛️", count: "643건" },
  ];

  return (
    // ✅ 헤더 아래, 메인 영역만 담당하는 컨테이너
    <div className="flex-1 overflow-y-auto p-8">
      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <button
          onClick={() => setCurrentScreen("generate")}
          className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-amber-400 group text-left"
        >
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
              ✨
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                AI 일정 생성 🐝
              </h3>
              <p className="text-gray-600 mb-3 text-sm">
                AI가 여행 조건을 분석하여 최적의 일정을 자동으로 생성합니다
              </p>
              <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm">
                시작하기 <span>›</span>
              </div>
            </div>
          </div>
        </button>

        <button
          onClick={() => setCurrentScreen("manual")}
          className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-amber-400 group text-left"
        >
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
              ✏️
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                직접 일정 만들기 ✏️
              </h3>
              <p className="text-gray-600 mb-3 text-sm">
                원하는 장소를 직접 검색하고 선택하여 나만의 여행 일정을
                구성합니다
              </p>
              <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm">
                시작하기 <span>›</span>
              </div>
            </div>
          </div>
        </button>

        <button
          onClick={() => setCurrentScreen("route")}
          className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-amber-400 group text-left"
        >
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
              🧭
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                최적 경로 계산 🗺️
              </h3>
              <p className="text-gray-600 mb-3 text-sm">
                이동 시간과 거리를 고려하여 가장 효율적인 동선을 제공합니다
              </p>
              <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm">
                시작하기 <span>›</span>
              </div>
            </div>
          </div>
        </button>

        <button
          onClick={() => setCurrentScreen("review")}
          className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-amber-400 group text-left"
        >
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
              💬
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                리뷰 작성 ⭐
              </h3>
              <p className="text-gray-600 mb-3 text-sm">
                여행 경험을 공유하고 다른 여행자들에게 도움을 주세요
              </p>
              <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm">
                시작하기 <span>›</span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* My Itineraries */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">내 여행 일정 🗺️</h2>
          <button className="text-amber-600 font-semibold hover:underline">
            전체보기
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {itineraries.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="text-5xl mb-4">{item.emoji}</div>
              <h3 className="font-bold text-xl text-gray-800 mb-2 group-hover:text-amber-600">
                {item.title}
              </h3>
              <div className="text-sm text-gray-600 mb-4">{item.date}</div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">진행률</span>
                  <span className="font-semibold text-gray-800">
                    {item.progress}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-amber-500 h-2 rounded-full"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <span>💰</span>
                  {item.budget}
                </span>
                <span className="flex items-center gap-1">
                  <span>👥</span>
                  {item.companion}
                </span>
                <span className="flex items-center gap-1">
                  <span>📅</span>
                  {item.days}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Destinations */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          인기 여행지 🔥
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {popularDestinations.map((place, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-amber-400"
            >
              <div className="text-4xl mb-3">{place.emoji}</div>
              <div className="font-bold text-gray-800 mb-1">{place.name}</div>
              <div className="text-sm text-gray-600">{place.count}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TribeeDashboard;
