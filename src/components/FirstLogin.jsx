import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function FirstLogin() {
  const navigate = useNavigate();

  const [lifeStage, setLifeStage] = useState([]);
  const [dueDate, setDueDate] = useState("");
  const [childCount, setChildCount] = useState("");
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [loading, setLoading] = useState(false); // ← 位置情報取得中にも使う

  // ライフステージ切り替え
  const toggleStage = (stage) => {
    if (lifeStage.includes(stage)) {
      setLifeStage(lifeStage.filter((s) => s !== stage));
    } else {
      setLifeStage([...lifeStage, stage]);
    }
  };

  // 不要な値をクリア
  useEffect(() => {
    if (!lifeStage.includes("pregnant")) setDueDate("");
    if (!lifeStage.includes("childcare")) setChildCount("");
  }, [lifeStage]);

  // 現在地取得
  const getLocation = () => {
    setLoading(true); // ← ここで「現在地取得中…」を表示

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLoading(false); // ← 成功したら消す
      },
      (err) => {
        alert("位置情報の取得に失敗しました。ブラウザの設定を確認してください。");
        console.error(err);
        setLoading(false); // ← 失敗しても消す
      }
    );
  };

  // 保存処理（localStorage のみ）
  const saveUser = async () => {
    if (loading) return;
    setLoading(true);

    try {
      if (!lifeStage.length) {
        alert("ライフステージを選択してください。");
        setLoading(false);
        return;
      }

      if (!location.lat || !location.lng) {
        alert("現在地を取得してください。");
        setLoading(false);
        return;
      }

      const userId = Date.now().toString();

      localStorage.setItem("userId", userId);
      localStorage.setItem("lifeStage", JSON.stringify(lifeStage));
      localStorage.setItem("dueDate", dueDate);
      localStorage.setItem("childCount", childCount);
      localStorage.setItem("userLat", location.lat);
      localStorage.setItem("userLon", location.lng);

      alert("保存しました！");
      navigate("/home");
    } catch (error) {
      console.error("保存エラー:", error);
      alert("通信エラーが発生しました。ネットワークを確認してください。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* 📍 現在地取得中（ど真ん中） */}
      {loading && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#ffe4ec",
            padding: "20px 28px",
            borderRadius: "16px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            zIndex: 9999,
            fontFamily: "'Noto Sans JP', sans-serif",
            fontWeight: "700",
            color: "#d96c9f",
            fontSize: "20px",
          }}
        >
          📍 現在地取得中…
        </div>
      )}

      <div
        style={{
          maxWidth: "420px",
          margin: "60px auto",
          padding: "30px",
          borderRadius: "16px",
          backgroundColor: "#fff",
          boxShadow: "0 6px 16px rgba(255,182,193,0.3)",
          fontFamily: "'Noto Sans JP', sans-serif",
          textAlign: "center",
        }}
      >
        <img
          src={logo}
          alt="Boshevi ロゴ"
          style={{
            display: "block",
            margin: "0 auto 20px",
            width: "140px",
            height: "140px",
            borderRadius: "50%",
            objectFit: "contain",
          }}
        />

        <h2
          style={{
            color: "#d96c9f",
            textAlign: "center",
            marginBottom: "24px",
            fontWeight: "600",
          }}
        >
          母子避難ナビ 初回設定
        </h2>

        <label style={{ color: "#555", fontWeight: "500" }}>
          ライフステージ：
        </label>

        <div style={{ marginTop: "10px", marginBottom: "20px", textAlign: "left" }}>
          <label>
            <input
              type="checkbox"
              checked={lifeStage.includes("pregnant")}
              onChange={() => toggleStage("pregnant")}
            />
            妊娠中
          </label>
          <br />
          <label>
            <input
              type="checkbox"
              checked={lifeStage.includes("childcare")}
              onChange={() => toggleStage("childcare")}
            />
            育児中
          </label>
        </div>

        {lifeStage.includes("pregnant") && (
          <>
            <label style={{ color: "#555", fontWeight: "500" }}>出産予定日：</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "6px",
                marginBottom: "20px",
                borderRadius: "8px",
                border: "1px solid #f8c8dc",
                backgroundColor: "#fff7fa",
              }}
            />
          </>
        )}

        {lifeStage.includes("childcare") && (
          <>
            <label style={{ color: "#555", fontWeight: "500" }}>子どもの人数：</label>
            <input
              type="number"
              min="1"
              value={childCount}
              onChange={(e) => setChildCount(e.target.value)}
              placeholder="例：2"
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "6px",
                marginBottom: "20px",
                borderRadius: "8px",
                border: "1px solid #f8c8dc",
                backgroundColor: "#fff7fa",
              }}
            />
          </>
        )}

        <button
          onClick={getLocation}
          style={{
            backgroundColor: "#f8c8dc",
            color: "#333",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            marginRight: "10px",
            fontWeight: "500",
          }}
        >
          現在地を取得
        </button>

        {location.lat && (
          <p style={{ marginTop: "10px", color: "#666" }}>
            現在地: {location.lat}, {location.lng}
          </p>
        )}

        <br /><br />

        <button
          onClick={saveUser}
          disabled={loading}
          style={{
            backgroundColor: loading ? "#f8c8dc" : "#f48fb1",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: "500",
            width: "100%",
          }}
        >
          {loading ? "保存中..." : "保存してはじめる"}
        </button>
      </div>
    </>
  );
}

export default FirstLogin;
