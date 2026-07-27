# Python-Chatbot 🤖

A simple, responsive web-based AI chatbot built with **Flask**, **JavaScript (ES6+)**, and powered by Google's **Gemini 2.5 Flash** model.

## 🚀 Features

- **Interactive Web Interface**: A clean, modern chat interface designed with custom CSS and Font Awesome icons.
- **Dynamic Conversations**: Real-time communication with a "Typing..." indicator.
- **Gemini 2.5 Flash Integration**: Leverages Google's state-of-the-art Generative AI for fast, context-aware responses.
- **Secure Environment**: Utilizes environment variables (`.env`) for safe storage of sensitive API credentials.

---

## 🛣️ API Routes & Endpoints

The backend is powered by a Flask server with the following endpoints:

### 1. Home Page
- **Route**: `/`
- **Method**: `GET`
- **Description**: Renders and returns the primary chat user interface (`templates/index.html`).

### 2. Chat Interaction
- **Route**: `/chat`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Request Payload**:
  ```json
  {
    "message": "Hello, how are you?"
  }
  ```
- **Response Payload**:
  ```json
  {
    "reply": "Hello! I am doing well, how can I help you today?"
  }
  ```
- **Description**: Receives the user's message, forwards it to the Gemini API, and returns the generated reply.

---

## 🛠️ Project Structure

```text
├── static/
│   ├── script.js        # Handles user input, fetch requests to /chat, and UI updates
│   └── style.css         # Custom responsive styling and chat layout
├── templates/
│   └── index.html       # The chat UI page markup
├── .env.example         # Example template for environment variables
├── .gitignore           # File and directory exclusions for Git
├── app.py               # Main Flask application and Gemini configuration
└── requirements.txt     # Python dependency list
```

---

## ⚙️ Installation & Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/sjha04180/Python-Chatbot.git
   cd Python-Chatbot
   ```

2. **Set Up a Virtual Environment**
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure Environment Variables**
   - Duplicate the `.env.example` file and rename it to `.env`:
     ```bash
     copy .env.example .env
     ```
   - Open `.env` and add your Google Gemini API key:
     ```env
     GEMINI_API_KEY=your_actual_api_key_here
     ```

5. **Run the Application**
   ```bash
   python app.py
   ```
   - Open your browser and navigate to `http://127.0.0.1:5000/`.

---

## 🎨 Credits
Made with ❤️ by [Sachin](https://github.com/sjha04180)
