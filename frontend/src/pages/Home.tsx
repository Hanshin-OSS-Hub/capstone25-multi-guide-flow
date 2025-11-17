import React, { useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import RightSidebar from "./RightSidebar";
import TribeeDashboard from "./TribeeDashboard";

const features = [
  {
    icon: "✨",
    title: "AI 일정 생성",
    desc: "여행 조건을 입력하면 AI가 최적의 일정을 자동으로 생성해드립니다",
    gradient: "from-yellow-400 to-amber-500",
  },
  {
    icon: "✏️",
    title: "직접 일정 생성",
    desc: "원하는 장소를 직접 선택하고 편집하여 나만의 일정을 만들어보세요",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: "🧭",
    title: "최적 경로 계산",
    desc: "이동 시간과 거리를 고려하여 가장 효율적인 동선을 제공합니다",
    gradient: "from-green-400 to-emerald-500",
  },
  {
    icon: "📍",
    title: "맛집 & 명소 추천",
    desc: "인기 명소부터 숨은 맛집까지 AI가 추천해드립니다",
    gradient: "from-red-400 to-pink-500",
  },
];

export default function Home() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSidebarToggle = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setSidebarOpen(true);
    } catch (e) {
      console.error("로그아웃 실패:", e);
      alert("로그아웃 중 오류가 발생했습니다.");
    }
  };

  // 🔹 로그인 안 된 상태: 기존 랜딩 화면 그대로
  if (!user) {
    return (
      <div>
        {/* Hero */}
        <section className="pt-6 pb-20 text-center">
          <div className="mb-8 animate-bounce">
            <div className="mb-6 text-7xl">🐝</div>
          </div>
          <h2 className="mb-6 text-4xl md:text-6xl font-bold text-gray-800">
            AI가 만드는 완벽한 여행 일정
          </h2>
          <p className="mx-auto mb-10 max-w-3xl text-lg md:text-2xl text-gray-600">
            Tribee와 함께 스마트하게 여행을 계획하세요
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-3 rounded-xl bg-linear-to-r from-yellow-400 to-amber-500 px-8 md:px-12 py-4 md:py-5 text-lg md:text-xl font-bold text-white transition-transform hover:scale-105 hover:shadow-2xl"
          >
            <span className="text-2xl">✨</span>
            AI로 일정 만들기 시작하기
          </Link>

          <div className="mt-16 rounded-2xl border-4 border-amber-200 bg-linear-to-br from-amber-100 to-yellow-100 p-12 shadow-2xl">
            <div className="mb-4 text-6xl">🗺️✈️🏖️</div>
            <p className="text-lg font-semibold text-gray-600">
              여행 계획의 새로운 경험
            </p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="home-section white">
          <div className="text-center">
            <h3 className="mb-4 text-3xl md:text-4xl font-bold text-gray-800">
              Tribee의 주요 기능
            </h3>
            <p className="text-xl text-gray-600">
              여행 계획부터 관리까지 모든 것을 한 곳에서
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="group cursor-pointer rounded-xl border border-amber-100 bg-white p-8 shadow-lg transition-all hover:border-amber-300 hover:shadow-2xl"
              >
                <div
                  className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br ${f.gradient} text-3xl transition-transform group-hover:scale-110`}
                >
                  {f.icon}
                </div>
                <h4 className="mb-2 text-xl font-bold text-gray-800">
                  {f.title}
                </h4>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Weather */}
        <section id="about" className="home-section">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h3 className="mb-6 text-3xl md:text-4xl font-bold text-gray-800">
                실시간 날씨 반영 🌤️
              </h3>
              <p className="mb-6 text-lg text-gray-600">
                여행 기간의 날씨를 자동으로 확인하고, 날씨에 맞는 대체 일정을
                추천해드립니다.
              </p>
              <ul className="space-y-3">
                {[
                  "우천 시 실내 활동 자동 추천",
                  "출발 전 날씨 알림",
                  "기온별 복장 추천",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border-4 border-blue-200 bg-linear-to-br from-sky-100 to-blue-100 p-12 text-center shadow-lg">
              <div className="mb-4 text-6xl">☀️⛅🌧️</div>
              <p className="text-lg font-bold text-gray-700">
                실시간 날씨 정보
              </p>
            </div>
          </div>
        </section>

        {/* Budget */}
        <section className="home-section white">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h3 className="mb-6 text-3xl md:text-4xl font-bold text-gray-800">
                스마트 예산 관리 💰
              </h3>
              <p className="mb-6 text-lg text-gray-600">
                교통비, 입장료, 식비 등을 자동으로 계산하여 예산 내에서 여행을
                계획할 수 있습니다.
              </p>
              <ul className="space-y-3">
                {[
                  "일정별 예상 비용 자동 계산",
                  "예산 초과 시 알림",
                  "카테고리별 지출 분석",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 rounded-2xl border-4 border-purple-200 bg-linear-to-br from-purple-100 to-pink-100 p-12 text-center shadow-lg md:order-2">
              <div className="mb-4 text-6xl">💰📊💳</div>
              <p className="text-lg font-bold text-gray-700">
                예산 관리 시스템
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl bg-linear-to-r from-yellow-400 to-amber-500 px-8 py-16 text-center text-white">
          <h3 className="mb-6 text-3xl md:text-4xl font-bold">
            지금 바로 시작하세요! 🚀
          </h3>
          <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
            무료로 가입하고 AI가 만드는 완벽한 여행 일정을 경험해보세요
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/signup"
              className="rounded-xl bg-white px-8 py-4 text-lg font-bold text-amber-600 transition-transform hover:scale-105 hover:shadow-2xl"
            >
              무료로 시작하기
            </Link>
            <Link
              to="/login"
              className="rounded-xl border-2 border-white bg-amber-600 px-8 py-4 text-lg font-bold text-white hover:shadow-2xl"
            >
              AI 일정 체험하기
            </Link>
          </div>
        </section>
      </div>
    );
  }

  // 🔹 로그인 된 상태: 대시보드 + 사이드바 화면
  return (
    <div className="flex h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      {/* 메인 영역: 대시보드 */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarOpen ? "mr-64" : "mr-20"
        }`}
      >
        <TribeeDashboard />
      </div>

      {/* 오른쪽 사이드바 */}
      <RightSidebar
        sidebarOpen={sidebarOpen}
        onToggle={handleSidebarToggle}
        onLogout={handleLogout}
        isLoggedIn={!!user}
      />
    </div>
  );
}
