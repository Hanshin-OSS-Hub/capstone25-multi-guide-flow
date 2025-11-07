import "./Login.css";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API 연동
    console.log({ email, pw });
  };

  return (
    <section className="auth-wrap">
      <h2 className="auth-title">로그인</h2>
      <form className="auth-form" onSubmit={onSubmit}>
        <label className="auth-label">
          이메일
          <input
            type="email"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="auth-label">
          비밀번호
          <input
            type="password"
            className="auth-input"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        <div className="auth-row">
          <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
            <input type="checkbox" className="h-4 w-4" /> 로그인 상태 유지
          </label>
          <a className="auth-link" href="#">
            비밀번호 찾기
          </a>
        </div>

        <button type="submit" className="auth-btn">
          로그인
        </button>
      </form>

      <p className="auth-meta">
        아직 계정이 없나요?{" "}
        <a className="auth-link" href="/signup">
          회원가입
        </a>
      </p>
    </section>
  );
}
