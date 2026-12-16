{
// US: state rate and average combined state + local rate, Tax Foundation, July 1 2026.
const US = [["Alabama",4,9.46],["Alaska",0,1.82],["Arizona",5.6,8.54],["Arkansas",6.5,9.48],["California",7.25,9.03],["Colorado",2.9,7.89],["Connecticut",6.35,6.35],["Delaware",0,0],["District of Columbia",6,6],["Florida",6,6.98],["Georgia",4,7.56],["Hawaii",4,4.5],["Idaho",6,6.03],["Illinois",6.25,8.98],["Indiana",7,7],["Iowa",6,6.94],["Kansas",6.5,8.71],["Kentucky",6,6],["Louisiana",5,10.13],["Maine",5.5,5.5],["Maryland",6,6],["Massachusetts",6.25,6.25],["Michigan",6,6],["Minnesota",6.875,8.14],["Mississippi",7,7.06],["Missouri",4.225,8.44],["Montana",0,0],["Nebraska",5.5,6.98],["Nevada",6.85,8.24],["New Hampshire",0,0],["New Jersey",6.625,6.6],["New Mexico",4.875,7.68],["New York",4,8.54],["North Carolina",4.75,7.1],["North Dakota",5,7.09],["Ohio",5.75,7.29],["Oklahoma",4.5,9.06],["Oregon",0,0],["Pennsylvania",6,6.34],["Rhode Island",7,7],["South Carolina",6,7.49],["South Dakota",4.2,6.11],["Tennessee",7,9.61],["Texas",6.25,8.2],["Utah",6.1,7.42],["Vermont",6,6.43],["Virginia",5.3,5.77],["Washington",6.5,9.57],["West Virginia",6,6.6],["Wisconsin",5,5.72],["Wyoming",4,5.39]];
const CA = [["Alberta",5,"GST 5%"],["British Columbia",12,"GST 5% + PST 7%"],["Manitoba",12,"GST 5% + RST 7%"],["New Brunswick",15,"HST 15%"],["Newfoundland and Labrador",15,"HST 15%"],["Northwest Territories",5,"GST 5%"],["Nova Scotia",14,"HST 14%"],["Nunavut",5,"GST 5%"],["Ontario",13,"HST 13%"],["Prince Edward Island",15,"HST 15%"],["Quebec",14.975,"GST 5% + QST 9.975%"],["Saskatchewan",11,"GST 5% + PST 6%"],["Yukon",5,"GST 5%"]];
const OTHER = [["uk20","United Kingdom VAT, standard rate",20,"Most goods and services"],["uk5","United Kingdom VAT, reduced rate",5,"For example home energy and child car seats"],["ie","Ireland VAT, standard rate",23,""],["de","Germany VAT, standard rate",19,""],["fr","France VAT, standard rate",20,""],["au","Australia GST",10,""],["nz","New Zealand GST",15,""]];
const sel = $('reg');
sel.innerHTML = '<optgroup label="United States (state rate)">' + US.map((s, i) => `<option value="us${i}">${s[0]} – ${s[1]}%</option>`).join('') + '</optgroup>'
  + '<optgroup label="Canada">' + CA.map((s, i) => `<option value="ca${i}">${s[0]} – ${s[1]}%</option>`).join('') + '</optgroup>'
  + '<optgroup label="Other countries">' + OTHER.map(s => `<option value="${s[0]}">${s[1]} – ${s[2]}%</option>`).join('') + '</optgroup>'
  + '<option value="custom">Other rate (type it below)</option>';
sel.value = 'us4';
function info(v) {
  if (v.startsWith('us')) { const s = US[+v.slice(2)]; return { r: s[1], n: s[0] + ': state rate ' + s[1] + '%. With city and county taxes the average combined rate is ' + s[2] + '%. ' + (s[2] > s[1] ? 'Change the rate to the combined rate for your city if you know it.' : '') }; }
  if (v.startsWith('ca')) { const s = CA[+v.slice(2)]; return { r: s[1], n: s[0] + ': ' + s[2] + '.' }; }
  const o = OTHER.find(x => x[0] === v); if (o) return { r: o[2], n: o[1] + ' ' + o[2] + '%. ' + o[3] };
  return null;
}
function pick() { const i = info(sel.value); if (i) { $('r').value = i.r; $('r').dispatchEvent(new Event('input')); } calc(); }
function calc() {
  const i = info(sel.value); $('rn').textContent = i ? i.n : 'Enter the tax rate that applies to you.';
  const a = num('a'), r = num('r') / 100, add = $('m').value === 'add', net = add ? a : a / (1 + r), tax = net * r;
  $('outl').textContent = add ? 'Price with tax' : 'Price with tax (as entered)';
  $('out').textContent = rs2(net + tax); $('net').textContent = rs2(net); $('tax').textContent = rs2(tax);
}
remember(['a', 'reg', 'r', 'm'], calc);
sel.addEventListener('change', pick);
$('m').addEventListener('change', calc);
}
