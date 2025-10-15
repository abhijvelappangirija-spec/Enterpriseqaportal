import { useState, useRef, useEffect } from "react";

const LoginPage = ({ onSuccess }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const correctPassword = "BAQAPD@2025";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === correctPassword) {
      sessionStorage.setItem("authenticated", "true");
      onSuccess();
    } else {
      setError("Incorrect password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center space-y-4 p-8 rounded-lg"
      >
        <h2 className="text-xl font-semibold">Authentication Required</h2>
        <input
          ref={inputRef}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Visitor password"
          className="px-4 py-2 w-64 bg-zinc-900 border border-zinc-700 rounded-md text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-white"
        />
        <button
          type="submit"
          className="w-64 px-4 py-2 bg-white text-black font-semibold rounded-md hover:bg-zinc-300 transition"
        >
          Unlock
        </button>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </form>
    </div>
  );
};

export default LoginPage;
