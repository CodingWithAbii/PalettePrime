# Palette Prime

Palette Prime is a modern, feature-rich color palette generator designed for designers and developers. Create, customize, and export beautiful color schemes with ease. This tool is built with Next.js, Tailwind CSS, and leverages AI for intelligent palette suggestions.

![Palette Prime Screenshot](https://placehold.co/800x450.png?text=App+Screenshot)
*Replace this with a screenshot of your application.*

## ✨ Features

-   **🎨 Instant Palette Generation**: Press the <kbd>Spacebar</kbd> to generate a new 5-color palette instantly.
-   **🔒 Lock Colors**: Love a color? Lock it in place and regenerate the rest of the palette around it.
-   **🔧 Fine-Tune Colors**: Click the palette icon on any color to adjust its HEX code, hue, saturation, and lightness with sliders.
-   **🤖 AI-Powered Suggestions**: Use the "AI Suggestions" feature to generate palettes from a text description (e.g., "autumn forest", "cyberpunk city").
-   **📋 Multiple Export Formats**: Copy individual color values (HEX, RGB, HSL) or export the entire palette as CSS variables or a Tailwind CSS configuration object.
-   **💾 Save & Load**: Save your favorite palettes as a `.json` file and load them back into the generator anytime.
-   **📱 Fully Responsive**: A clean, intuitive interface that works beautifully on all screen sizes.

## 🚀 Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [Shadcn/ui](https://ui.shadcn.com/)
-   **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)

## 🏁 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have Node.js and npm installed on your machine.
- [Node.js](https://nodejs.org/) (which includes npm)

### Installation

1.  **Clone the repository**
    ```sh
    git clone https://github.com/your-username/palette-prime.git
    cd palette-prime
    ```
2.  **Install NPM packages**
    ```sh
    npm install
    ```
3.  **Set up Environment Variables**
    If you want to use the AI features, you'll need to add your Google AI API key to a `.env` file at the root of the project.
    ```
    GEMINI_API_KEY=YOUR_API_KEY
    ```
4.  **Run the development server**
    ```sh
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Usage

-   Press the **Spacebar** to generate new palettes.
-   Click the **lock icon** on a color swatch to keep it from changing.
-   Click the **palette icon** to open the color editor.
-   Use the **AI Suggestions** button to get palettes from a theme.
-   Use the **Copy**, **Save**, and **Load** buttons in the header to manage your palettes.

