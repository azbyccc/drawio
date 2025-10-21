# UST10 Yield Plot

An interactive web-based visualization for US Treasury 10-Year Bond Yields.

## Overview

This application provides a comprehensive view of historical US Treasury 10-Year Constant Maturity Rate data with interactive charts and statistical analysis.

## Features

- **Interactive Chart**: Smooth line chart with hover tooltips showing exact yield values
- **Multiple Time Ranges**: View data from 30 days to all-time historical data
- **Real-time Statistics**: Current yield, period high/low, average, and change metrics
- **Responsive Design**: Works on desktop and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations
- **Data Source**: Federal Reserve Economic Data (FRED) API

## Quick Start

### Option 1: Open Directly (with sample data)

1. Open `index.html` in your web browser
2. The application will display with generated sample data that mimics real yield patterns

### Option 2: Use Real Data (requires FRED API key)

1. Get a free API key from [FRED](https://fred.stlouisfed.org/docs/api/api_key.html)
2. Open `app.js` and replace `YOUR_FRED_API_KEY` on line 9 with your actual API key:
   ```javascript
   this.fredApiKey = 'your_actual_api_key_here';
   ```
3. Open `index.html` in your web browser
4. The application will fetch real-time data from FRED

### Option 3: Local Web Server (recommended)

For the best experience and to avoid CORS issues with API calls:

```bash
# Using Python 3
python3 -m http.server 8000

# Or using Python 2
python -m SimpleHTTPServer 8000

# Or using Node.js
npx http-server -p 8000
```

Then open http://localhost:8000 in your browser.

## Usage

### Time Range Selection

Choose from multiple time ranges:
- Last 30 Days
- Last 90 Days
- Last 6 Months
- Last Year (default)
- Last 2 Years
- Last 5 Years
- Last 10 Years
- All Time (since 1962)

### Refresh Data

Click the "Refresh Data" button to reload the yield data with the current time range selection.

### Chart Interaction

- **Hover**: Move your mouse over the chart to see exact yield values for specific dates
- **Zoom**: The chart automatically adjusts scale based on data range
- **Responsive**: Resizes automatically to fit your screen

### Statistics Panel

View key metrics at a glance:
- **Current Yield**: Most recent yield value
- **Period High**: Highest yield in selected time range
- **Period Low**: Lowest yield in selected time range
- **Average**: Mean yield over the period
- **Change**: Absolute change from start to end of period
- **Change %**: Percentage change over the period

## Technical Details

### Technologies Used

- **HTML5**: Structure and layout
- **CSS3**: Styling with gradients and animations
- **JavaScript (ES6+)**: Application logic
- **Chart.js**: Chart rendering library
- **FRED API**: Data source for treasury yields

### Data Source

The application uses the FRED (Federal Reserve Economic Data) API to fetch the DGS10 series:
- **Series ID**: DGS10
- **Series Name**: 10-Year Treasury Constant Maturity Rate
- **Units**: Percent
- **Frequency**: Daily
- **Source**: Board of Governors of the Federal Reserve System (US)

### Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

### File Structure

```
.
├── index.html      # Main HTML file with structure and styling
├── app.js          # JavaScript application logic
└── README.md       # This file
```

## Understanding US Treasury 10-Year Yields

### What is it?

The 10-Year Treasury yield represents the return on investment for a 10-year US government bond. It's one of the most important economic indicators in the world.

### Why it matters

1. **Economic Health**: Rising yields often signal economic growth expectations
2. **Mortgage Rates**: Strongly influences 30-year mortgage rates
3. **Corporate Borrowing**: Serves as benchmark for corporate bond pricing
4. **Investment Decisions**: Affects stock market valuations and investor behavior
5. **Fed Policy**: Reflects market expectations of Federal Reserve actions

### Interpreting Trends

- **Rising Yields**: May indicate economic optimism, inflation concerns, or Fed tightening
- **Falling Yields**: May suggest economic worries, deflation fears, or flight to safety
- **Volatility**: Reflects uncertainty in economic outlook or market sentiment

## API Key Setup (Optional)

To use real-time data instead of sample data:

1. Visit https://fred.stlouisfed.org/
2. Create a free account
3. Go to https://fred.stlouisfed.org/docs/api/api_key.html
4. Request an API key (instant approval)
5. Copy your API key
6. Open `app.js` and replace the placeholder:
   ```javascript
   this.fredApiKey = 'YOUR_FRED_API_KEY'; // Replace this
   ```

## Troubleshooting

### Chart not displaying

- Ensure you're opening the file in a modern web browser
- Check browser console for errors (F12)
- Try using a local web server instead of opening the file directly

### API errors

- Verify your API key is correct
- Check internet connection
- Ensure FRED API is accessible (not blocked by firewall)
- The application will automatically fall back to sample data if API fails

### Slow loading

- Select a shorter time range (e.g., "Last Year" instead of "All Time")
- Check network connection
- Clear browser cache

## Customization

### Changing Colors

Edit the CSS gradient in `index.html`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adjusting Chart Appearance

Modify Chart.js options in `app.js` under `renderChart()` method.

### Adding More Statistics

Add calculations in `updateStats()` method in `app.js`.

## License

This project is open source and available for educational and commercial use.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## Resources

- [FRED API Documentation](https://fred.stlouisfed.org/docs/api/fred/)
- [Chart.js Documentation](https://www.chartjs.org/docs/)
- [US Treasury Direct](https://www.treasurydirect.gov/)
- [Federal Reserve](https://www.federalreserve.gov/)

## Author

Created with Claude Code for financial data visualization and education.

---

**Disclaimer**: This tool is for informational purposes only. It does not constitute financial advice. Always consult with a qualified financial advisor before making investment decisions.
