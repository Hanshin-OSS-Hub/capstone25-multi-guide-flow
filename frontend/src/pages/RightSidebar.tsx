import React from "react";

interface RightSidebarProps {
  sidebarOpen: boolean;
  onToggle: () => void;
  onLogout?: () => void; // ✅ 추가
  isLoggedIn?: boolean; // ✅ 추가
}

const RightSidebar: React.FC<RightSidebarProps> = ({
  sidebarOpen,
  onToggle,
  onLogout,
  isLoggedIn,
}) => {
  return (
    <div
      className="fixed right-0 top-0 h-screen bg-white border-l border-gray-200 transition-all duration-300"
      style={{
        width: sidebarOpen ? "256px" : "64px",
        zIndex: 100,
      }}
    >
      {/* Toggle Button (Top) */}
      <div className="h-20 flex items-center justify-center border-b border-gray-200">
        <button
          onClick={onToggle}
          className="p-2 hover:bg-amber-50 rounded-lg transition-all"
        >
          <span className="text-2xl">☰</span>
        </button>
      </div>

      {/* Menu Items */}
      <nav className="p-2 space-y-2">
        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-amber-50 text-amber-600 transition-all">
          <span className="text-xl">🏠</span>
          {sidebarOpen && (
            <span className="font-semibold whitespace-nowrap">홈</span>
          )}
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-all">
          <span className="text-xl">✨</span>
          {sidebarOpen && (
            <span className="font-semibold whitespace-nowrap">
              AI 일정 생성
            </span>
          )}
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-all">
          <span className="text-xl">✏️</span>
          {sidebarOpen && (
            <span className="font-semibold whitespace-nowrap">직접 만들기</span>
          )}
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-all">
          <span className="text-xl">🧭</span>
          {sidebarOpen && (
            <span className="font-semibold whitespace-nowrap">
              최적 경로 계산
            </span>
          )}
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-all">
          <span className="text-xl">📅</span>
          {sidebarOpen && (
            <span className="font-semibold whitespace-nowrap">
              내 여행 일정
            </span>
          )}
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-all">
          <span className="text-xl">💬</span>
          {sidebarOpen && (
            <span className="font-semibold whitespace-nowrap">리뷰</span>
          )}
        </button>
      </nav>

      {/* Bottom Menu */}
      <div className="absolute bottom-0 left-0 right-0 p-2 border-t border-gray-200 space-y-2">
        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-all">
          <span className="text-xl">⚙️</span>
          {sidebarOpen && (
            <span className="font-semibold whitespace-nowrap">설정</span>
          )}
        </button>

        {/* ✅ 로그인된 상태에서만 로그아웃 표시 */}
        {isLoggedIn && (
          <button
            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-600 transition-all"
            onClick={onLogout}
          >
            <span className="text-xl">🚪</span>
            {sidebarOpen && (
              <span className="font-semibold whitespace-nowrap">로그아웃</span>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default RightSidebar;
