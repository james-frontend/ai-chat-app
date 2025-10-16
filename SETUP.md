# Quick Setup Guide

## 1. Create Environment File

Create a `.env` file in the root directory with your OpenAI API key:

```bash
# Create .env file
echo "VITE_OPENAI_API_KEY=your_actual_api_key_here" > .env
```

## 2. Get OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create account
3. Click "Create new secret key"
4. Copy the key and replace `your_actual_api_key_here` in your `.env` file

## 3. Start Development Server

```bash
npm run dev
```

## 4. Test the App

1. Open `http://localhost:5173`
2. Check browser console for "API Key configured: true"
3. Type a message and test the chat functionality

## Troubleshooting

- **API Key Error**: Make sure your `.env` file is in the root directory
- **CORS Issues**: The app is configured for browser usage
- **Rate Limits**: OpenAI has usage limits, check your account

## File Structure

```
ai-chat-app/
├── .env                 # Your API key (create this)
├── .env.example         # Template (create this)
├── src/
│   ├── App.tsx          # Main app with all features
│   └── App.css          # Styling
└── README.md           # Full documentation
```
