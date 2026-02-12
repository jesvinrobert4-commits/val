# Valentine's Day Website ❤️

A romantic, interactive single-page website built with Next.js, Tailwind CSS, and Framer Motion.

## 🚀 Getting Started

Since this project was set up manually, you'll need to install the dependencies first.

1.  **Install Dependencies**:
    Open your terminal in the `valentine-website` folder and run:
    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open the Website**:
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Customization

This website is designed for you to personalize!

### 1. Add Your Photos
- Place your photos in the `public/images` folder.
- Open the relevant component files (e.g., `src/components/sections/OurBeginning.tsx`).
- Uncomment the `Image` components and update the `src` to match your filenames.

### 2. Update the Text
- **Our Beginning**: Edit `src/components/sections/OurBeginning.tsx` to tell your story.
- **Growing Together**: Edit the `memories` array in `src/components/sections/GrowingTogether.tsx`.
- **Love Letter**: Edit the `letterContent` variable in `src/components/sections/LoveLetter.tsx`.
- **Why I Love You**: Edit the `reasons` array in `src/components/sections/WhyILoveYou.tsx`.

### 3. Add Background Music
- Place an MP3 file named `music.mp3` in the `public` folder.
- The music player will appear in the bottom right corner.

## 📦 Deployment

This project is ready for Vercel.
1. Push your code to GitHub.
2. Import the project in Vercel.
3. It should deploy automatically with zero configuration!

Enjoy your Valentine's Day! 💖
