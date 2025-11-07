import "./Signup.css";
import { useState } from "react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API 연동 + 유효성 검사
    console.log({ name, email, pw, pw2 });
  };

  return (
    <section className="auth-wrap">
      <h2 className="auth-title">회원가입</h2>
      <form className="auth-form" onSubmit={onSubmit}>
        <label className="auth-label">
          이름
          <input
            className="auth-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="홍길동"
            required
          />
        </label>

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

        <label className="auth-label">
          비밀번호 확인
          <input
            type="password"
            className="auth-input"
            value={pw2}
            onChange={(e) => setPw2(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        <label className="auth-agree">
          <input type="checkbox" className="h-4 w-4" required />
          <span>
            <a className="auth-link" href="#">
              이용약관
            </a>{" "}
            및{" "}
            <a className="auth-link" href="#">
              개인정보처리방침
            </a>
            에 동의합니다
          </span>
        </label>

        <button type="submit" className="auth-btn">
          가입하기
        </button>
      </form>

      <p className="auth-meta">
        이미 계정이 있나요?{" "}
        <a className="auth-link" href="/login">
          로그인
        </a>
      </p>
    </section>
  );
}
