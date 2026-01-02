// index.js
const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const { saveMessage } = require("./src/service/messageService");
require("./src/config/scheduler"); // 스케줄러 자동 실행

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // HTML, JS 제공

// ✅ 포트 번호 직접 지정 (undefined 문제 해결)
const PORT = 3000;

// HTTP 서버 생성
const server = http.createServer(app);

// WebSocket 서버 생성
const wss = new WebSocket.Server({ server });

// WebSocket 연결
wss.on("connection", (ws) => {
    console.log("WebSocket client connected");

    ws.on("message", async (msg) => {
        const text = msg.toString();

        // 메시지 저장
        await saveMessage({
            userId: 1,
            role: "user",
            content: text
        });

        // 그대로 클라이언트에 돌려주기 (테스트용)
        ws.send("[서버 응답] " + text);
    });
});

// 서버 실행
server.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
});
