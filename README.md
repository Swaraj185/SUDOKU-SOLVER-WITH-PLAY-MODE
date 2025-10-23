# 🧩 Sudoku Solver & Game

A modern, interactive Sudoku solver and game built with vanilla HTML, CSS, and JavaScript. Features both solving capabilities and a play mode with predefined puzzles. This project demonstrates efficient backtracking algorithms and provides an engaging user experience with real-time validation and multiple game modes.

## ✨ Features

### 🎯 Core Functionality
- **Sudoku Solver**: Automatically solves any valid Sudoku puzzle using backtracking algorithm
- **Play Mode**: Interactive game with predefined puzzles of varying difficulty
- **Real-time Validation**: Instant feedback on invalid entries with visual indicators
- **Timer**: Track your solving time in play mode
- **Difficulty Estimation**: Automatically calculates puzzle difficulty percentage

### 🎨 User Experience
- **Dark Mode Toggle**: Switch between light and dark themes
- **Responsive Design**: Works on desktop and mobile devices
- **Visual Feedback**: Color-coded cells for filled, invalid, and correct entries
- **Intuitive Controls**: Simple button interface for all functions

### 🔧 Technical Features
- **Backtracking Algorithm**: Efficient solving using recursive backtracking
- **Input Validation**: Prevents invalid number entries (1-9 only)
- **Grid Validation**: Real-time checking of row, column, and 3x3 box constraints
- **Predefined Puzzles**: Multiple built-in puzzles for play mode

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Swaraj185/SUDOKU-SOLVER-WITH-PLAY-MODE.git
   cd SUDOKU-SOLVER-WITH-PLAY-MODE
   ```

2. Open `index.html` in your web browser

### Alternative: Live Demo
Simply open the `index.html` file in any modern web browser - no server required!

## 🎮 How to Use

### Solve Mode
1. **Enter Numbers**: Click on any cell and enter numbers 1-9
2. **Get Help**: Click "Solve" to automatically solve the puzzle
3. **Reset**: Click "Reset" to clear the board
4. **Validate**: Invalid entries will be highlighted in red

### Play Mode
1. **Start Game**: Click "Play Mode 🎮" to load a random puzzle
2. **Fill Numbers**: Enter numbers in the empty cells
3. **Check Solution**: Click "Check ✅" to verify your solution
4. **Timer**: Your solving time is tracked automatically

### Dark Mode
- Click "Toggle Dark Mode 🌙" to switch between light and dark themes

## 📁 Project Structure

```
SUDOKU-SOLVER-WITH-PLAY-MODE/
├── index.html          # Main HTML file
├── script.js           # JavaScript logic and algorithms
├── style.css           # CSS styling and themes
├── .gitignore          # Git ignore file
├── LICENSE             # MIT License file
└── README.md           # Project documentation
```

## 🔧 Technical Details

### Algorithm
The solver uses a **backtracking algorithm**:
1. Find an empty cell
2. Try numbers 1-9
3. Check if the number is valid (no conflicts)
4. If valid, recursively solve the rest
5. If no solution found, backtrack and try next number

### Validation
- **Row Check**: No duplicate numbers in each row
- **Column Check**: No duplicate numbers in each column  
- **Box Check**: No duplicate numbers in each 3x3 subgrid

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🎯 Features in Detail

### Visual Indicators
- **Green Background**: Pre-filled puzzle numbers (play mode)
- **Red Background**: Invalid entries
- **White/Transparent**: User-entered numbers

### Responsive Design
- Adapts to different screen sizes
- Touch-friendly on mobile devices
- Optimized button sizes for touch interaction

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

1. **Bug Reports**: Found a bug? Open an issue with details
2. **Feature Requests**: Have an idea? Suggest it in an issue
3. **Code Contributions**: Fork, make changes, and submit a pull request

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m "Add feature"`
6. Push: `git push origin feature-name`
7. Create a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by classic Sudoku puzzles and mathematical problem-solving
- Built with modern web technologies and clean code practices
- Thanks to the open-source community for inspiration and learning resources

## 📞 Contact

If you have questions or suggestions, feel free to:
- Open an issue on GitHub
- Contact the maintainer through GitHub

---

**Happy Sudoku Solving! 🧩✨**
