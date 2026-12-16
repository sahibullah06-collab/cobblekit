{
const U = {
  Length: { 'Millimeter': .001, 'Centimeter': .01, 'Meter': 1, 'Kilometer': 1000, 'Inch': .0254, 'Foot': .3048, 'Yard': .9144, 'Mile': 1609.344, 'Nautical mile': 1852 },
  Weight: { 'Milligram': 1e-6, 'Gram': .001, 'Kilogram': 1, 'Metric ton (tonne)': 1000, 'Ounce': .028349523125, 'Pound': .45359237, 'Stone (UK)': 6.35029318, 'US ton (short ton)': 907.18474, 'UK ton (long ton)': 1016.0469088 },
  Temperature: { 'Celsius': 0, 'Fahrenheit': 0, 'Kelvin': 0 },
  Area: { 'Square inch': .00064516, 'Square foot': .09290304, 'Square yard': .83612736, 'Acre': 4046.8564224, 'Square mile': 2589988.110336, 'Square centimeter': 1e-4, 'Square meter': 1, 'Hectare': 1e4, 'Square kilometer': 1e6 },
  Volume: { 'Milliliter': .001, 'Liter': 1, 'Cubic meter': 1000, 'Teaspoon (US)': .00492892159375, 'Tablespoon (US)': .01478676478125, 'Fluid ounce (US)': .0295735295625, 'Cup (US)': .2365882365, 'Pint (US)': .473176473, 'Quart (US)': .946352946, 'Gallon (US)': 3.785411784, 'Fluid ounce (UK)': .0284130625, 'Pint (UK)': .56826125, 'Gallon (UK)': 4.54609, 'Cubic inch': .016387064, 'Cubic foot': 28.316846592 },
  Speed: { 'Miles per hour': .44704, 'Kilometers per hour': 1 / 3.6, 'Meters per second': 1, 'Feet per second': .3048, 'Knots': 1852 / 3600 },
  'Data size': { 'Bit': .125, 'Byte': 1, 'Kilobyte (KB)': 1e3, 'Megabyte (MB)': 1e6, 'Gigabyte (GB)': 1e9, 'Terabyte (TB)': 1e12, 'Kibibyte (KiB)': 1024, 'Mebibyte (MiB)': 1048576, 'Gibibyte (GiB)': 1073741824 },
  Time: { 'Second': 1, 'Minute': 60, 'Hour': 3600, 'Day': 86400, 'Week': 604800, 'Year (365 days)': 31536000 }
};
const DEFAULTS = { Length: ['Inch', 'Centimeter'], Weight: ['Pound', 'Kilogram'], Temperature: ['Fahrenheit', 'Celsius'], Area: ['Square foot', 'Square meter'], Volume: ['Gallon (US)', 'Liter'], Speed: ['Miles per hour', 'Kilometers per hour'], 'Data size': ['Megabyte (MB)', 'Gigabyte (GB)'], Time: ['Hour', 'Minute'] };
const toK = (v, u) => u === 'Celsius' ? v + 273.15 : u === 'Fahrenheit' ? (v - 32) * 5 / 9 + 273.15 : v;
const fromK = (k, u) => u === 'Celsius' ? k - 273.15 : u === 'Fahrenheit' ? (k - 273.15) * 9 / 5 + 32 : k;
const conv = (v, a, b, t) => t === 'Temperature' ? fromK(toK(v, a), b) : v * U[t][a] / U[t][b];
const show = n => !Number.isFinite(n) ? '–' : n !== 0 && (Math.abs(n) >= 1e12 || Math.abs(n) < 1e-6) ? n.toExponential(6) : (+n.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 10 });
function fill() {
  const t = $('t').value, o = Object.keys(U[t]).map(k => '<option>' + k + '</option>').join('');
  $('from').innerHTML = o; $('to').innerHTML = o; [$('from').value, $('to').value] = DEFAULTS[t];
}
function calc() {
  const t = $('t').value, v = parseFloat($('v').value), a = $('from').value, b = $('to').value;
  if (!U[t][a]) fill();
  $('lbl').textContent = (Number.isFinite(v) ? show(v) : '') + ' ' + $('from').value + ' =';
  $('out').textContent = Number.isFinite(v) ? show(conv(v, $('from').value, $('to').value, t)) + ' ' + $('to').value : '–';
  $('all').innerHTML = Number.isFinite(v) ? Object.keys(U[t]).map(u => '<div><span>' + u + '</span><b>' + show(conv(v, $('from').value, u, t)) + '</b></div>').join('') : '';
}
$('t').addEventListener('change', () => { fill(); calc(); });
$('from').addEventListener('change', calc); $('to').addEventListener('change', calc); $('v').addEventListener('input', calc);
$('sw').onclick = () => { [$('from').value, $('to').value] = [$('to').value, $('from').value]; calc(); };
fill(); calc();
}
