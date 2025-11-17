import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth(); // ✅ logout 제거

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initial = (
    user?.displayName?.[0] ??
    user?.email?.[0] ??
    "U"
  ).toUpperCase();

  const displayName =
    user?.displayName ?? (user?.email ? user.email.split("@")[0] : "사용자");

  return (
    <div className="min-h-dvh bg-linear-to-br from-yellow-50 via-white to-amber-50 text-gray-800">
      {/* Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-amber-100 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-white/80 backdrop-blur-sm"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">
          {/* 로고 */}
          <Link to="/" className="group flex items-center gap-3">
            <span className="text-4xl transition-transform group-hover:scale-110">
              🐝
            </span>
            <span>
              <span className="bg-linear-to-r from-yellow-500 to-amber-500 bg-clip-text text-3xl font-bold text-transparent">
                Tribee
              </span>
              <p className="text-xs text-gray-500">Smart Travel Planner</p>
            </span>
          </Link>

          {/* 네비게이션: 로그인 / 회원가입 or 프로필 */}
          <div className="flex items-center gap-4 text-sm">
            {user ? (
              // ✅ 로그인 상태: 프로필만 표시
              <div className="flex items-center gap-3 pl-4 border-l border-amber-100">
                <div className="w-9 h-9 bg-linear-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {initial}
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-gray-800">
                    {displayName}
                  </div>
                  <div className="text-[10px] text-gray-500">{user.email}</div>
                </div>
              </div>
            ) : (
              // ❌ 비로그인 상태
              <>
                <NavLink
                  to="/login"
                  className="text-gray-600 hover:text-amber-600"
                >
                  로그인
                </NavLink>
                <NavLink
                  to="/signup"
                  className="rounded-lg bg-linear-to-r from-yellow-400 to-amber-500 px-4 py-2 font-semibold text-white hover:shadow-lg"
                >
                  회원가입
                </NavLink>
              </>
            )}
          </div>
        </nav>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-8 pt-28 pb-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 px-8 py-12 text-gray-300">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="text-3xl">🐝</div>
                <h4 className="text-xl font-bold text-white">Tribee</h4>
              </div>
              <p className="text-sm">AI 기반 스마트 여행 플래너</p>
            </div>

            <div>
              <h5 className="mb-3 font-bold text-white">서비스</h5>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="hover:text-amber-400">AI 일정 생성</span>
                </li>
                <li>
                  <span className="hover:text-amber-400">직접 일정 만들기</span>
                </li>
                <li>
                  <span className="hover:text-amber-400">최적 경로 계산</span>
                </li>
                <li>
                  <span className="hover:text-amber-400">리뷰 작성</span>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="mb-3 font-bold text-white">개발팀</h5>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="hover:text-amber-400">팀 소개</span>
                </li>
                <li className="flex items-center gap-2 hover:text-amber-400">
                  <span>Github</span>
                  <span className="text-xs">↗</span>
                </li>
                <li>
                  <span className="hover:text-amber-400">문의하기</span>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="mb-3 font-bold text-white">정책</h5>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="hover:text-amber-400">이용약관</span>
                </li>
                <li>
                  <span className="hover:text-amber-400">개인정보처리방침</span>
                </li>
                <li>
                  <span className="hover:text-amber-400">쿠키 정책</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>
              © {new Date().getFullYear()} Tribee. 캡스톤 프로젝트. All rights
              reserved.
            </p>
            <p className="mt-2 text-gray-500">
              Made with 💛 by Multi Guide Flow Team
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
