# AI Chat Assistant

A modern, lightweight React application that integrates with OpenAI's API to provide an intelligent chat experience. Built with React, TypeScript, and Vite for optimal performance and developer experience.

## Features

- 🤖 **AI-Powered Conversations**: Chat with OpenAI's GPT models
- 💬 **Real-time Chat Interface**: Clean, modern UI with message history
- ⚡ **Fast & Responsive**: Built with Vite for lightning-fast development
- 🎨 **Beautiful Design**: Gradient backgrounds and smooth animations
- 📱 **Mobile Friendly**: Responsive design that works on all devices
- 🔄 **Loading States**: Visual feedback during API calls
- ❌ **Error Handling**: Graceful error handling and user feedback
- 🗑️ **Clear History**: Easy way to start fresh conversations
- 💾 **Persistent Chat**: Chat history maintained during session

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- OpenAI API key

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Navigate to the project directory
cd ai-chat-app

# Install dependencies
npm install
```

### 2. Configure OpenAI API Key

1. Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a `.env` file in the root directory:

```bash
# Copy the example environment file
cp .env.example .env
```

3. Edit the `.env` file and add your API key:

```
VITE_OPENAI_API_KEY=your_actual_api_key_here
```

**Important**: Never commit your `.env` file to version control. The `.env` file is already included in `.gitignore`.

### 3. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Start a Conversation**: Type your message in the input field and press Enter or click the send button
2. **View Responses**: AI responses will appear in real-time with a typing indicator
3. **Clear History**: Click the "Clear Chat" button to start a new conversation
4. **Error Handling**: If there's an API error, you'll see a helpful error message

## Project Structure

```
ai-chat-app/
├── src/
│   ├── App.tsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── .env.example         # Environment variables template
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## Technologies Used

- **React 19**: Latest React with hooks
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **OpenAI API**: GPT-3.5-turbo integration
- **Lucide React**: Beautiful icons
- **CSS3**: Modern styling with gradients and animations

## API Configuration

The app uses OpenAI's Chat Completions API with the following configuration:

- **Model**: `gpt-3.5-turbo`
- **Max Tokens**: 1000
- **Temperature**: 0.7 (balanced creativity)

## Security Notes

- API keys are stored in environment variables
- The app uses `dangerouslyAllowBrowser: true` for client-side API calls
- For production, consider implementing a backend proxy for API calls

## Troubleshooting

### Common Issues

1. **API Key Error**: Make sure your `.env` file contains a valid OpenAI API key
2. **CORS Issues**: The app is configured to work with OpenAI's CORS policy
3. **Rate Limiting**: OpenAI has rate limits; you may need to wait between requests

### Getting Help

- Check the browser console for error messages
- Verify your API key is valid and has sufficient credits
- Ensure you have an active internet connection

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues and enhancement requests!