# 💬 Ollama Local Chat Application

A simple and elegant React-based chat interface for interacting with locally running Ollama AI models. This application provides a clean UI to chat with AI models running entirely on your local machine.

## ✨ Features

- 🚀 Fast and responsive chat interface
- 💾 Conversation history display
- 🔒 100% local - no data sent to external servers
- ⌨️ Keyboard shortcuts (Enter to send)
- 🎨 Clean and modern UI

## 📋 Prerequisites

Before running this project, you need to have the following installed:

### 1. Node.js
- Download and install from [nodejs.org](https://nodejs.org/)
- Recommended version: 18.x or higher

### 2. Ollama
- **Download**: Visit [ollama.ai](https://ollama.ai) and download the installer for your OS
- **Install**: Follow the installation instructions for your platform
- **Verify**: After installation, open a terminal and run:
  ```bash
  ollama --version
  ```

### 3. Pull the AI Model
This application uses the `gpt-oss:120b-cloud` model. After installing Ollama, pull the model:

```bash
ollama pull gpt-oss:120b-cloud
```

> **Note**: If this model is not available, you can modify the model name in `src/App.jsx` (line 22) to use other models like:
> - `llama2`
> - `mistral`
> - `codellama`
> - `phi`
> 
> To see all available models, run: `ollama list` or visit [ollama.ai/library](https://ollama.ai/library)

## 🚀 Getting Started

### Installation

1. **Clone the repository** (or download the project)
   ```bash
   git clone <your-repo-url>
   cd "Ollama Local ChatBot"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Make sure Ollama is running**
   - Ollama typically runs automatically after installation
   - It should be accessible at `http://localhost:11434`
   - To verify, open your browser and visit: `http://localhost:11434`

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173` (or another port if 5173 is busy).

## 🎮 Usage

1. Type your question or prompt in the textarea
2. Press **Enter** or click the **Ask** button
3. Wait for the AI to respond
4. Your conversation history will be displayed below

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Changing the AI Model

Edit `src/App.jsx` and modify line 22:

```javascript
model: "gpt-oss:120b-cloud",  // Change this to your preferred model
```

### Changing Ollama Port

If your Ollama instance runs on a different port, edit line 18 in `src/App.jsx`:

```javascript
const res = await fetch("http://localhost:11434/api/chat", {
```

## ❗ Troubleshooting

### "Failed to connect to Ollama" Error

**Possible causes:**
1. Ollama is not running
   - **Solution**: Start Ollama or restart your computer (it should auto-start)
   
2. Ollama is running on a different port
   - **Solution**: Check Ollama's port and update `src/App.jsx`
   
3. The model is not installed
   - **Solution**: Run `ollama pull gpt-oss:120b-cloud`

### Model Not Found

If you get a model not found error:
1. Check available models: `ollama list`
2. Pull the model: `ollama pull <model-name>`
3. Update the model name in `src/App.jsx`

### Slow Responses

- Large models (like 120b) require significant RAM and processing power
- Consider using smaller models like `llama2:7b` or `mistral:7b` for faster responses

## 🏗️ Built With

- **React** 19.1.1 - UI framework
- **Vite** 7.1.2 - Build tool and dev server
- **Ollama** - Local AI model runtime

## 📝 License

ISC

## 👤 Author

Rishab


