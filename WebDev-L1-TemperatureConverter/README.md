# Thermo — Temperature Converter

Thermo is a responsive temperature conversion web
application developed using HTML, CSS and JavaScript.

## Internship Information

- Name: Fabrice Mucyo
- Organization: Oasis Infobyte
- Domain: Web Development & Designing
- Level: 1
- Task: 3 — Temperature Converter

## Project Overview

Thermo allows users to convert temperatures between
Celsius, Fahrenheit and Kelvin.

The application provides instant results, numerical
input validation, conversion history and interactive
temperature indicators.

## Features

- Celsius, Fahrenheit and Kelvin conversion
- Real-time temperature conversion
- Numeric input validation
- Absolute zero validation
- Temperature unit swapping
- Quick temperature examples
- Dynamic result colours
- Conversion formula display
- Copy result functionality
- Conversion history
- Reuse previous conversions
- Local storage
- Dark and light modes
- Responsive user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript
- CSS Grid
- CSS Flexbox
- Local Storage API
- Clipboard API
- Font Awesome
- Google Fonts

## Conversion Formulas

| Conversion | Formula |
|------------|---------|
| Celsius to Fahrenheit | F = (C × 9/5) + 32 |
| Celsius to Kelvin | K = C + 273.15 |
| Fahrenheit to Celsius | C = (F - 32) × 5/9 |
| Fahrenheit to Kelvin | K = (F - 32) × 5/9 + 273.15 |
| Kelvin to Celsius | C = K - 273.15 |
| Kelvin to Fahrenheit | F = (K - 273.15) × 9/5 + 32 |

## Absolute Zero Validation

The application rejects temperatures below:

- Celsius: -273.15°C
- Fahrenheit: -459.67°F
- Kelvin: 0 K

## Project Structure

```text
WebDev-L1-TemperatureConverter/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshots/
├── index.html
└── README.md
```

## How to Run

1. Clone the repository.

```bash
git clone https://github.com/FabriceMUCYO/OIBSIP.git
```

2. Navigate to the project folder.

```bash
cd OIBSIP/WebDev-L1-TemperatureConverter
```

3. Open the project using Visual Studio Code.

4. Run index.html using Live Server.

## Example Test Cases

| Input | Conversion | Expected Result |
|-------|------------|-----------------|
| 0°C | Fahrenheit | 32°F |
| 100°C | Fahrenheit | 212°F |
| 32°F | Celsius | 0°C |
| 25°C | Kelvin | 298.15 K |
| 0 K | Celsius | -273.15°C |
| -40°C | Fahrenheit | -40°F |
| -300°C | Fahrenheit | Validation error |
| ABC | Celsius | Validation error |

## Additional Information

Results are displayed to a maximum of two decimal
places for ordinary temperature values.

Temperature status labels are illustrative categories
used for visual feedback.

The five most recent saved conversions are stored
locally in the user's browser.

## Learning Outcomes

This project helped me practise:

- JavaScript functions
- Conditional statements
- Mathematical calculations
- DOM manipulation
- Event listeners
- Form validation
- Browser local storage
- Responsive web design

## Author

Fabrice Mucyo

[GitHub Profile](https://github.com/FabriceMUCYO)

## Acknowledgements

Oasis Infobyte for providing the opportunity to
develop practical web development skills.

## Screenshots

### Desktop View

![Desktop](screenshots/desktop.png)

### Mobile View

![Mobile](screenshots/mobile.png)

### Dark Mode

![Dark Mode](screenshots/dark-mode.png)

### Conversion History

![History](screenshots/history.png)