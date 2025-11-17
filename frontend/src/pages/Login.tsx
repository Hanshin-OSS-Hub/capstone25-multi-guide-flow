import "./Login.css";
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");

  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      // Firebase 로그인
      await signInWithEmailAndPassword(auth, email, pw);

      // 로그인 성공 → 메인(또는 대시보드)으로 이동
      navigate("/"); // 나중에 /dashboard로 바꾸고 싶으면 여기만 수정
    } catch (err: any) {
      console.error(err);

      switch (err.code) {
        case "auth/user-not-found":
          setError("가입되지 않은 이메일입니다.");
          break;
        case "auth/wrong-password":
          setError("비밀번호가 올바르지 않습니다.");
          break;
        case "auth/invalid-email":
          setError("이메일 형식이 올바르지 않습니다.");
          break;
        case "auth/too-many-requests":
          setError("로그인 시도가 너무 많습니다. 잠시 후 다시 시도해주세요.");
          break;
        default:
          setError("로그인에 실패했습니다. 잠시 후 다시 시도해주세요.");
      }
    } finally {
      setLoading(false);
    }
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

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? "로그인 중..." : "로그인"}
        </button>

        {error && <p className="auth-error">{error}</p>}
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
