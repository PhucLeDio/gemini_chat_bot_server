# Gemini Chatbot Server

Server chatbot sử dụng Google AI Studio API (Gemini).

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Tạo file `.env` từ `.env.example`:
```bash
cp .env.example .env
```

3. Thêm API key của bạn vào file `.env`:
   - Lấy API key từ: https://aistudio.google.com/apikey
   - Thêm vào file `.env`: `GEMINI_API_KEY=your_api_key_here`

## Chạy server

### Development mode (với auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

Server sẽ chạy tại: `http://localhost:3000`

## API Endpoints

### 1. Health Check
```
GET /health
```

Response:
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

### 2. Chat (Simple)
```
POST /chat
```

Request body:
```json
{
  "message": "Explain how AI works in a few words",
  "model": "gemini-2.5-flash"  // optional, defaults to gemini-2.5-flash
}
```

Response:
```json
{
  "success": true,
  "response": "AI works by...",
  "model": "gemini-2.5-flash"
}
```

### 3. Chat with History
```
POST /chat/history
```

Request body:
```json
{
  "messages": [
    { "role": "user", "content": "Hello" },
    { "role": "assistant", "content": "Hi! How can I help you?" },
    { "role": "user", "content": "What is AI?" }
  ],
  "model": "gemini-2.5-flash"  // optional
}
```

Response:
```json
{
  "success": true,
  "response": "AI is...",
  "model": "gemini-2.5-flash"
}
```

## Ví dụ sử dụng

### Sử dụng curl:
```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, how are you?"}'
```

### Sử dụng JavaScript/TypeScript:
```javascript
const response = await fetch('http://localhost:3000/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    message: 'Explain how AI works in a few words'
  })
});

const data = await response.json();
console.log(data.response);
```

## Models

Bạn có thể sử dụng các model khác của Gemini:
- `gemini-2.5-flash` (default)
- `gemini-1.5-pro`
- `gemini-1.5-flash`
- Và các model khác từ Google AI Studio

## Lưu ý

- Đảm bảo bạn đã có API key hợp lệ từ Google AI Studio
- API key được lưu trong biến môi trường `GEMINI_API_KEY`
- Server sử dụng CORS để cho phép requests từ các domain khác

