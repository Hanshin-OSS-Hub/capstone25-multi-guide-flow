import "./Signup.css";
import React, { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");

  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(); // ⭐ 추가됨

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // 1) 기본 유효성 검사
    if (pw !== pw2) {
      setError("비밀번호가 서로 일치하지 않습니다.");
      return;
    }

    if (pw.length < 6) {
      setError("비밀번호는 6자 이상이어야 합니다.");
      return;
    }

    try {
      setLoading(true);

      // 2) Firebase Auth 회원가입
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        pw
      );

      // 3) displayName 저장
      if (name.trim()) {
        await updateProfile(userCredential.user, {
          displayName: name.trim(),
        });
      }

      alert("회원가입이 완료되었습니다. 로그인해주세요.");

      // ⭐ 성공 후 로그인 페이지로 이동
      navigate("/login");
    } catch (err: any) {
      console.error(err);

      // Firebase 에러 코드에 따른 메시지 처리
      switch (err.code) {
        case "auth/email-already-in-use":
          setError("이미 가입된 이메일입니다.");
          break;
        case "auth/invalid-email":
          setError("이메일 형식이 올바르지 않습니다.");
          break;
        case "auth/weak-password":
          setError("비밀번호는 6자 이상이어야 합니다.");
          break;
        default:
          setError("회원가입에 실패했습니다. 잠시 후 다시 시도해주세요.");
      }
    } finally {
      setLoading(false);
    }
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

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? "가입 중..." : "가입하기"}
        </button>

        {error && <p className="auth-error">{error}</p>}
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
