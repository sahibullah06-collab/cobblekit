C = {}
C['salary-calculator'] = dict(
title='Salary to hourly calculator – convert annual, monthly and hourly pay',
desc='Convert a salary between yearly, monthly, weekly, daily and hourly pay, with your own hours and paid time off. $65,000 a year is $31.25 an hour at 40 hours a week.',
howh='How to convert salary to hourly pay',
how=['Enter your pay and choose whether it is per year, month, week, day or hour.','Enter your usual hours and days per week.','Optionally add paid holidays and vacation days to see what you earn per hour actually worked.','Read your pay in every period.'],
abouth='The standard conversion',
about='<p>A full-time US year is usually counted as 40 hours × 52 weeks = <b>2,080 hours</b>. So a yearly salary divided by 2,080 gives the hourly rate, and an hourly rate × 2,080 gives the yearly salary. For a quick estimate, double the hourly rate and add three zeros: $25 an hour is about $50,000 a year.</p>',
body='<h2>Common conversions at 40 hours a week</h2><div class="scroll"><table class="amort"><thead><tr><th>Per year</th><th>Per month</th><th>Per week</th><th>Per hour</th></tr></thead><tbody><tr><td>$40,000</td><td>$3,333</td><td>$769</td><td>$19.23</td></tr><tr><td>$50,000</td><td>$4,167</td><td>$962</td><td>$24.04</td></tr><tr><td>$65,000</td><td>$5,417</td><td>$1,250</td><td>$31.25</td></tr><tr><td>$80,000</td><td>$6,667</td><td>$1,538</td><td>$38.46</td></tr><tr><td>$100,000</td><td>$8,333</td><td>$1,923</td><td>$48.08</td></tr></tbody></table></div><h2>Comparing job offers</h2><p>An offer with a higher salary but longer hours can pay less per hour. Enter each offer with its real weekly hours and compare the hourly figure. Benefits such as health insurance, retirement matching and paid time off are worth thousands of dollars a year, so include them in your comparison.</p><p>All figures are before tax. For pay after tax, use the <a href="/paycheck-calculator">US paycheck calculator</a> or the <a href="/take-home-pay-calculator-uk">UK take-home pay calculator</a>.</p>',
faq=[('How much is $20 an hour per year?','About $41,600 at 40 hours a week for 52 weeks.'),('How many work hours are in a year?','2,080 for a standard 40-hour week. Subtract holidays and vacation for hours actually worked.'),('Is this before or after tax?','Before tax.')])

C['credit-card-payoff-calculator'] = dict(
title='Credit card payoff calculator – how long to pay off your balance',
desc='See how many months it takes to pay off a credit card at your APR and monthly payment, the total interest, and the payment needed to be debt-free by a date.',
howh='How to plan your credit card payoff',
how=['Enter the card balance and the APR from your statement.','Enter the amount you will pay each month.','Read how long it takes and how much interest you pay.','Or enter a number of months to see the payment needed to clear it in that time.'],
abouth='Why minimum payments take so long',
about='<p>With a $6,000 balance at 22.9% APR, about $115 of interest is added in the first month alone. Paying $250 a month clears it in <b>33 months</b> with about <b>$2,100</b> of interest. Doubling the payment to $500 clears it in 14 months and cuts interest to about $880.</p>',
body='<h2>Ways to pay it off faster</h2><ul><li><b>Pay more than the minimum.</b> Even $50 extra a month makes a big difference.</li><li><b>Avalanche method:</b> pay minimums on every card and put the extra on the highest-APR card. This saves the most interest.</li><li><b>Snowball method:</b> put the extra on the smallest balance first. It costs a little more but the quick wins keep many people motivated.</li><li><b>Balance transfer:</b> a 0% intro APR card can save a lot, but check the transfer fee (often 3% to 5%) and the rate after the intro period.</li><li><b>Stop adding new charges</b> to the card you are paying off.</li></ul><h2>How the interest is worked out</h2><p>Card issuers charge interest daily on your average balance. This calculator uses the APR divided by 12 each month, which gives a very close estimate. Late fees and new purchases are not included.</p><p>If you are struggling with debt, a non-profit credit counseling agency can help you set up a plan. In the US, look for agencies approved by the NFCC.</p>',
faq=[('How long will it take to pay off $5,000 on a credit card?','At 22% APR and $200 a month, about 34 months with roughly $1,750 in interest. Enter your own numbers above.'),('What if my payment is less than the interest?','The balance will never be paid off. The calculator warns you if that happens.'),('Does it include new purchases?','No. It assumes you stop using the card.')])

C['compound-interest-calculator'] = dict(
title='Compound interest calculator – growth with monthly contributions',
desc='See how savings or investments grow with compound interest and monthly additions. Choose daily, monthly, quarterly or yearly compounding and view a year-by-year chart.',
howh='How to use the compound interest calculator',
how=['Enter the amount you start with.','Enter how much you will add every month (or 0).','Enter the yearly interest rate and the number of years.','Choose how often interest is compounded, then read the final balance and the yearly chart.'],
abouth='What compound interest is',
about='<p>Compound interest means you earn interest on your interest. With $10,000 at 7%, the first year earns $700. The second year earns 7% on $10,700, which is $749, and so on. The longer the money is left alone, the faster it grows.</p>',
body='<h2>Example</h2><p>$10,000 plus $200 a month at 7% compounded monthly for 10 years grows to about <b>$54,700</b>. You put in $34,000; about $20,700 is interest.</p><h2>The rule of 72</h2><p>Divide 72 by the yearly rate to estimate how many years it takes to double your money. At 6% it doubles in about 12 years; at 9%, about 8 years.</p><h2>Choosing a realistic rate</h2><ul><li><b>High-yield savings accounts and CDs</b> pay a fixed or variable rate set by the bank.</li><li><b>Stock market index funds</b> have historically averaged higher returns over long periods, but they go up and down and can lose money. Many planners use 5% to 7% after inflation for long-term estimates.</li><li>Remember that taxes and fees reduce real returns.</li></ul><p>To plan regular investing with yearly increases, use the <a href="/investment-calculator">investment calculator</a>. To plan for a savings goal, use the <a href="/savings-calculator">savings planner</a>.</p>',
faq=[('What is the formula for compound interest?','A = P × (1 + r/n)^(n×t), where P is the starting amount, r the yearly rate, n the number of compounding periods per year and t the years. Monthly additions are added each month.'),('Does compounding frequency matter much?','A little. At 7%, monthly compounding gives an effective rate of 7.23% a year, and daily gives about 7.25%.'),('Is the result guaranteed?','Only for fixed-rate products like CDs. Investment returns vary.')])

C['savings-calculator'] = dict(
title='Savings goal calculator – how much to save each month',
desc='Find how much you need to save each month to reach a savings goal by a date, including money you have already saved and the interest it earns.',
h1='Savings goal calculator',sub='Find out how much to put aside each month to reach your goal on time.',
howh='How to plan a savings goal',
how=['Enter the amount you want to have, for example an emergency fund, a down payment or a vacation.','Enter how many years you have.','Enter what you have already saved.','Enter the yearly interest rate your savings account pays, or 0. Read the monthly amount to save.'],
abouth='How it is worked out',
about='<p>The calculator first grows what you already have at the interest rate, then works out the equal monthly deposit that, with interest, makes up the rest. For a $20,000 goal in 5 years with $2,000 already saved at 5%, you need to save about <b>$256 a month</b>. Interest contributes about $2,600 of the total.</p>',
body='<h2>Common savings goals</h2><ul><li><b>Emergency fund:</b> three to six months of essential expenses is the usual guideline.</li><li><b>Home down payment:</b> 20% avoids PMI on a conventional mortgage, though many buyers put down less. See the <a href="/mortgage-calculator">mortgage calculator</a>.</li><li><b>Car:</b> a larger down payment means a smaller loan; see the <a href="/auto-loan-calculator">auto loan calculator</a>.</li><li><b>Vacation or wedding:</b> short-term goals are best kept in a savings account, not invested.</li></ul><h2>Make it automatic</h2><p>Set up an automatic transfer to a separate savings account on payday. Money you do not see in your checking account is easier not to spend. High-yield savings accounts usually pay more than standard accounts at big banks.</p>',
faq=[('How much should I have in an emergency fund?','Three to six months of essential expenses; more if your income is irregular.'),('Should I include interest?','Yes, if the money is in an interest-paying account. Use 0 if it is not.'),('Is my information stored?','Only in your browser so it is there next time.')])

C['investment-calculator'] = dict(
title='Investment calculator – monthly investing growth and the cost of waiting',
desc='See how a monthly investment grows over time, with yearly increases, and how much less you end up with if you start a few years later.',
h1='Investment calculator',sub='See how investing a fixed amount every month grows, and what it costs to wait.',
howh='How to use the investment calculator',
how=['Enter how much you will invest every month.','Enter the number of years and an expected yearly return.','Optionally raise the amount each year, for example by 5% as your pay rises.','Compare with starting a few years later to see the cost of waiting.'],
abouth='The cost of waiting',
about='<p>Investing $300 a month for 15 years at 7% grows to about <b>$95,600</b>, of which $54,000 is your own money. If you wait 5 years and invest for only 10, you end up with about <b>$52,200</b>. Starting early matters more than almost anything else, because returns have more time to compound.</p>',
body='<h2>Where people invest monthly</h2><ul><li><b>401(k) or 403(b)</b> through an employer, especially up to the employer match, which is effectively free money.</li><li><b>IRA or Roth IRA</b> in the US, or a <b>Stocks and Shares ISA</b> or <b>SIPP</b> in the UK, which give tax advantages.</li><li><b>Low-cost index funds</b> that track a whole market are a common choice for long-term investors.</li></ul><h2>Choosing a return</h2><p>Returns are never guaranteed, and markets can fall sharply in some years. For long-term planning, many people use 5% to 7% a year for a diversified stock portfolio after inflation, and less for bonds or cash. Fees of 1% a year can reduce your final amount by a fifth or more over 30 years, so look for low-cost funds.</p><p class="note">This is an estimate for planning, not investment advice. Consider speaking to a licensed financial adviser.</p>',
faq=[('What return should I use?','5% to 7% is a common long-term planning assumption for a diversified stock portfolio after inflation. Use a lower rate for a cautious estimate.'),('Why raise the amount each year?','Increasing contributions as your income grows makes a large difference over decades.'),('Are taxes included?','No. Taxes depend on the account type and where you live.')])

C['budget-calculator'] = dict(
title='Budget planner – the 50/30/20 rule for your monthly income',
desc='Split your take-home pay into needs, wants and savings with the 50/30/20 budget rule, or set your own percentages. Free monthly budget calculator.',
h1='Budget planner (50/30/20)',sub='Split your monthly take-home pay into needs, wants and savings.',
howh='How to use the 50/30/20 budget',
how=['Enter your monthly take-home pay: what reaches your bank account after tax.','Keep the 50/30/20 split or change the percentages so they add up to 100.','See how much goes to needs, wants and savings or debt each month and in a year.'],
abouth='The 50/30/20 rule',
about='<ul><li><b>50% needs:</b> rent or mortgage, utilities, groceries, insurance, transport and minimum debt payments.</li><li><b>30% wants:</b> eating out, entertainment, shopping, subscriptions and trips.</li><li><b>20% savings and extra debt payments:</b> emergency fund, retirement and paying debt off faster.</li></ul><p>The rule was popularised by Senator Elizabeth Warren in the book <i>All Your Worth</i> as a simple starting point.</p>',
body='<h2>Example</h2><p>On $5,000 a month take-home, 50/30/20 means $2,500 for needs, $1,500 for wants and $1,000 for savings, or $12,000 saved in a year.</p><h2>When to change the split</h2><ul><li>In high-cost cities, needs often take 60% or more. Try 60/20/20 and cut wants rather than savings.</li><li>With credit card debt, move more to the third bucket until it is gone; use the <a href="/credit-card-payoff-calculator">credit card payoff calculator</a> to plan.</li><li>If you can, saving more than 20% speeds up goals like a house or early retirement.</li></ul><p>Not sure of your take-home pay? Work it out with the <a href="/paycheck-calculator">US paycheck calculator</a> or the <a href="/take-home-pay-calculator-uk">UK take-home pay calculator</a>.</p>',
faq=[('Is the 50/30/20 rule based on gross or net income?','Net income: your pay after taxes.'),('Do debt payments count as needs?','Minimum payments are needs. Extra payments to clear debt faster belong in the 20%.'),('What if my needs are more than 50%?','That is common in expensive areas. Reduce wants first and keep saving something every month.')])

C['tip-calculator'] = dict(
title='Tip calculator – work out the tip and split the bill',
desc='Calculate the tip on a restaurant bill at 15%, 18%, 20% or any rate and split the total between any number of people. Quick and free.',
howh='How to calculate a tip',
how=['Enter the bill amount.','Enter the tip percentage.','Enter how many people are paying.','See the tip, the total and what each person pays.'],
abouth='Quick tip math',
about='<p>To find 20%, move the decimal point one place left and double it: on an $85 bill, 10% is $8.50, so 20% is $17. For 15%, add half of 10% to 10%: $8.50 + $4.25 = $12.75.</p>',
body='<h2>Tipping guidelines in the US</h2><ul><li><b>Sit-down restaurants:</b> 15% to 20% of the pre-tax bill is standard; 20% or more for great service.</li><li><b>Bars:</b> about $1 to $2 per drink, or 15% to 20% of the tab.</li><li><b>Food delivery:</b> 10% to 20%, with a few dollars minimum.</li><li><b>Taxis and rideshare:</b> 10% to 20%.</li><li><b>Hair salons and barbers:</b> 15% to 20%.</li></ul><p>Check the bill first: some restaurants add a service charge or automatic gratuity for large groups, so you may not need to tip again.</p><h2>Tipping in the UK and Canada</h2><p>In the UK, 10% to 12.5% is usual in restaurants, and many add a discretionary service charge to the bill. In Canada, tipping customs are similar to the US, typically 15% to 20%.</p>',
faq=[('Should I tip on the total before or after tax?','Etiquette guides usually say before tax, but many people tip on the total.'),('How much is a 20% tip on $50?','$10, for a total of $60.'),('How do I split the bill evenly?','Enter the number of people; the calculator divides the total including tip.')])

C['discount-calculator'] = dict(
title='Discount calculator – sale price after percent off',
desc='Find the sale price after a percentage discount, stacked discounts like 25% off plus an extra 10%, and the price with sales tax. See how much you save.',
howh='How to calculate a discount',
how=['Enter the original price.','Enter the discount percentage.','If there is an extra discount, such as "an extra 10% at checkout", enter it too.','Optionally add your sales tax rate to see the final price.'],
abouth='Stacked discounts are not added together',
about='<p>"25% off, plus an extra 20%" is not 45% off. The second discount applies to the already reduced price: $100 becomes $75, then 20% off $75 is $60. That is a total of 40% off. The calculator shows the true total discount.</p>',
body='<h2>Shopping tips</h2><ul><li>Compare the final price, not the size of the discount. A 40% discount on an inflated "original" price may be worse than a smaller discount elsewhere.</li><li>Check unit prices for groceries and household goods.</li><li>Add sales tax for US purchases; the <a href="/sales-tax-calculator">sales tax calculator</a> has every state\'s rate.</li><li>For "buy one, get one 50% off", the discount is 25% on two items.</li></ul><p>Working out a percentage for anything else? Use the <a href="/percentage-calculator">percentage calculator</a>.</p>',
faq=[('How do I calculate 25% off?','Multiply the price by 0.75. $80 at 25% off is $60.'),('Is 20% off then 10% off the same as 30% off?','No. It is 28% off in total.'),('Is sales tax charged on the sale price?','Yes, in US states sales tax is usually charged on the discounted price.')])

C['simple-interest-calculator'] = dict(
title='Simple interest calculator – interest on the original amount',
desc='Calculate simple interest and the total amount for any principal, rate and time in years, months or days. Includes the formula and examples.',
howh='How to calculate simple interest',
how=['Enter the principal: the amount borrowed or deposited.','Enter the yearly interest rate.','Enter the time and choose years, months or days.','Read the interest, the total and the interest per year and month.'],
abouth='The formula',
about='<p><b>Interest = principal × rate × time</b>. On $10,000 at 5% for 3 years: 10,000 × 0.05 × 3 = <b>$1,500</b>, for a total of $11,500. Interest is only charged on the original amount, never on interest already earned.</p>',
body='<h2>Simple versus compound interest</h2><p>With compound interest, interest is added to the balance and then earns interest itself. Over 3 years at 5%, $10,000 compounded yearly grows to $11,576 instead of $11,500. The gap widens over longer periods; see the <a href="/compound-interest-calculator">compound interest calculator</a>.</p><h2>Where simple interest is used</h2><ul><li>Some auto loans and personal loans, where interest is charged on the outstanding principal.</li><li>Short-term loans and promissory notes between people.</li><li>Treasury bills and some bonds pay interest based on simple interest.</li><li>School maths problems.</li></ul><p>For days, the calculator uses a 365-day year. Some lenders use 360 days, which gives slightly more interest.</p>',
faq=[('What is the simple interest formula?','I = P × r × t, with the rate as a decimal and time in years.'),('How do I calculate interest for months?','Choose months; the calculator divides by 12.'),('Is simple interest better for borrowers?','Yes. You pay less than with compound interest at the same rate.')])

C['inflation-calculator'] = dict(
title='Inflation calculator – future cost and buying power of money',
desc='See what things will cost in the future at a given inflation rate, and how much buying power today\'s money loses over time. Free inflation calculator.',
howh='How to use the inflation calculator',
how=['Enter an amount in today\'s money.','Enter an expected yearly inflation rate.','Enter the number of years.','See the future price of the same things and what today\'s amount will be worth.'],
abouth='What inflation does',
about='<p>Inflation is the general rise in prices over time. At 3% a year, something that costs $1,000 today will cost about <b>$1,344</b> in 10 years. Put the other way, $1,000 kept as cash will only buy what about <b>$744</b> buys today.</p>',
body='<h2>Which rate to use</h2><p>The US Federal Reserve, the Bank of England and the Bank of Canada all aim for inflation of about 2% a year over time. Actual inflation varies: it was much higher in 2021 to 2023. For long-term planning, 2.5% to 3% is a common assumption. Check the latest Consumer Price Index (CPI) from the Bureau of Labor Statistics in the US or the Office for National Statistics in the UK for current figures.</p><h2>Why it matters</h2><ul><li><b>Retirement planning:</b> a retirement budget of $50,000 a year today needs about $90,000 in 20 years at 3% inflation.</li><li><b>Savings:</b> money in an account paying less than inflation loses real value.</li><li><b>Pay rises:</b> a 3% raise in a year with 4% inflation is a pay cut in real terms.</li></ul>',
faq=[('How much will $100 be worth in 10 years?','At 3% inflation, it will buy what about $74 buys today.'),('What is a normal inflation rate?','Central banks in the US, UK and Canada target about 2% a year.'),('Can I calculate past inflation?','This calculator uses one rate for every year. For exact historical values, use official CPI data.')])

C['roi-calculator'] = dict(
title='ROI calculator – return on investment and annualized return',
desc='Calculate return on investment (ROI) as a percentage, your gain or loss, and the annualized return (CAGR) over the time you held it. Free ROI calculator.',
howh='How to calculate ROI',
how=['Enter the amount you invested.','Enter what it is worth now, or what you got back.','Optionally enter how many years you held it to see the yearly return.'],
abouth='The ROI formula',
about='<p><b>ROI = (final value − amount invested) ÷ amount invested × 100</b>. Investing $10,000 and getting back $13,500 is a 35% return. Over 3 years, that is an annualized return (CAGR) of about <b>10.5% a year</b>.</p>',
body='<h2>Why annualized return matters</h2><p>A 35% return sounds better than 20%, but not if the 35% took 3 years and the 20% took one. Annualized return, or CAGR (compound annual growth rate), lets you compare investments held for different lengths of time.</p><h2>Include every cost</h2><p>For an honest ROI, add fees, commissions and other costs to the amount invested, and include dividends or rent received in the final value. For marketing campaigns, ROI = (revenue from the campaign − its cost) ÷ cost.</p><p>To project future growth instead, use the <a href="/compound-interest-calculator">compound interest calculator</a>.</p>',
faq=[('What is a good ROI?','It depends on the risk and time. Compare with alternatives, such as a broad stock index or a savings account, over the same period.'),('Can ROI be negative?','Yes. A negative ROI means you lost money.'),('What is CAGR?','The steady yearly growth rate that would turn the starting amount into the final amount over the same number of years.')])

C['profit-margin-calculator'] = dict(
title='Profit margin calculator – margin, markup and profit from cost and price',
desc='Calculate profit margin, markup and profit from cost and selling price, with total profit and revenue for any number of units. For small businesses and sellers.',
howh='How to calculate profit margin',
how=['Enter the cost of one item: what you pay to make or buy it.','Enter the selling price.','Optionally enter the number of units sold.','Read the margin, markup, profit per unit and totals.'],
abouth='Margin versus markup',
about='<p><b>Margin</b> is profit as a percentage of the selling price. <b>Markup</b> is profit as a percentage of the cost. An item that costs $40 and sells for $65 makes $25 profit: a 38.5% margin but a 62.5% markup. Mixing them up is one of the most common pricing mistakes.</p>',
body='<h2>Formulas</h2><ul><li>Profit = price − cost</li><li>Margin = profit ÷ price × 100</li><li>Markup = profit ÷ cost × 100</li></ul><h2>What is a good margin?</h2><p>It depends heavily on the industry. Grocery stores often work on gross margins of 20% to 30%, while software and many online services have margins above 70%. Remember that gross margin does not include overheads like rent, wages and advertising; use the <a href="/break-even-calculator">break-even calculator</a> to see how many sales cover them.</p><p>Selling on marketplaces like Amazon, Etsy or eBay? Include their fees and shipping in your cost to see your real margin. To set a price from a target margin, use the <a href="/markup-calculator">markup calculator</a>.</p>',
faq=[('How do I calculate profit margin?','Subtract cost from price, divide by price and multiply by 100.'),('Can margin be more than 100%?','No. Markup can be, but margin is always below 100%.'),('Should sales tax be included in the price?','No. Use the price before sales tax or VAT.')])

C['markup-calculator'] = dict(
title='Markup calculator – selling price from cost and markup or margin',
desc='Find the selling price from your cost and a markup or target margin, see the profit and the equivalent margin, and add sales tax. For pricing products.',
howh='How to price with markup',
how=['Enter your cost per item.','Enter a percentage and say whether it is a markup on cost or a margin on price.','Optionally add sales tax.','Read the selling price, the profit and the equivalent margin or markup.'],
abouth='Pricing for a target margin',
about='<p>To get a 40% margin, you cannot just add 40% to the cost. Price = cost ÷ (1 − margin). A $40 item at a 40% margin sells for $40 ÷ 0.6 = <b>$66.67</b>. Adding 40% markup would give $56, which is only a 28.6% margin.</p>',
body='<h2>Markup to margin</h2><div class="scroll"><table class="amort"><thead><tr><th>Markup</th><th>Margin</th></tr></thead><tbody><tr><td>25%</td><td>20%</td></tr><tr><td>50%</td><td>33.3%</td></tr><tr><td>75%</td><td>42.9%</td></tr><tr><td>100%</td><td>50%</td></tr><tr><td>200%</td><td>66.7%</td></tr></tbody></table></div><h2>Common retail practice</h2><p>"Keystone" pricing means doubling the wholesale cost, a 100% markup or 50% margin. Many shops use it as a starting point, then adjust for competition and demand.</p><p>To check the margin on a price you already have, use the <a href="/profit-margin-calculator">profit margin calculator</a>.</p>',
faq=[('What is the formula for markup?','Selling price = cost × (1 + markup ÷ 100).'),('How do I convert markup to margin?','Margin = markup ÷ (100 + markup) × 100.'),('Should I add sales tax to my price?','In the US, prices are usually shown before sales tax. In the UK and EU, consumer prices include VAT.')])

C['break-even-calculator'] = dict(
title='Break-even calculator – units and sales needed to cover costs',
desc='Find how many units you need to sell to break even and to hit a profit target, from fixed costs, price and variable cost per unit. For startups and small businesses.',
howh='How to find your break-even point',
how=['Enter your fixed costs per month: rent, salaries, software, insurance.','Enter your price per unit and the variable cost per unit: materials, packaging, shipping, payment fees.','Optionally enter a monthly profit target.','Read the break-even units and sales, and the units needed for your target.'],
abouth='The formula',
about='<p><b>Break-even units = fixed costs ÷ (price − variable cost)</b>. The part in brackets is the contribution margin: what each sale adds towards fixed costs. With $12,000 of fixed costs, a $45 price and an $18 variable cost, each sale contributes $27, so you need <b>445 units</b> a month, or about $20,000 in sales, to break even.</p>',
body='<h2>Using the result</h2><ul><li><b>Is the plan realistic?</b> 445 units a month is about 15 a day. Compare with your actual or expected sales.</li><li><b>Raise the price:</b> at $50 the contribution is $32 and break-even falls to 375 units.</li><li><b>Cut variable costs:</b> cheaper packaging or shipping lowers the units needed.</li><li><b>Reduce fixed costs:</b> start smaller until sales grow.</li></ul><p>With a $5,000 profit target, you would need 630 units a month. Check your margins per product with the <a href="/profit-margin-calculator">profit margin calculator</a>.</p>',
faq=[('What are fixed costs?','Costs that stay the same however much you sell: rent, salaries, insurance, software subscriptions.'),('What are variable costs?','Costs that rise with each sale: materials, packaging, shipping and card fees.'),('What if price is lower than variable cost?','You lose money on every sale and can never break even.')])

C['commission-calculator'] = dict(
title='Commission calculator – flat or tiered sales commission',
desc='Calculate sales commission at a flat rate or with a higher rate above a target, plus base salary and the effective commission rate. For sales reps and agents.',
howh='How to calculate commission',
how=['Enter the sales amount.','Enter the commission rate.','For a tiered plan, enter the target and the higher rate paid on sales above it.','Add your base salary to see total pay.'],
abouth='Tiered commission',
about='<p>In a tiered plan, the higher rate only applies to sales above the target. With $50,000 of sales, 5% up to $40,000 and 8% above it, commission is $2,000 + $800 = <b>$2,800</b>, an effective rate of 5.6%.</p>',
body='<h2>Common commission structures</h2><ul><li><b>Straight commission:</b> pay is entirely commission. Common in real estate and some sales roles.</li><li><b>Base plus commission:</b> a fixed salary plus a smaller commission rate.</li><li><b>Tiered or accelerators:</b> higher rates once a quota is reached.</li><li><b>Draw against commission:</b> an advance that is repaid from future commission.</li></ul><h2>Real estate example</h2><p>On a $400,000 home with a 5% total commission, the fee is $20,000, often split between the buyer\'s and seller\'s brokerages and then between each agent and their broker. Commission rates are negotiable.</p><p>Commission is taxed as regular income. See your take-home with the <a href="/paycheck-calculator">paycheck calculator</a>.</p>',
faq=[('How do I calculate a 5% commission?','Multiply the sales amount by 0.05. $50,000 in sales earns $2,500.'),('Does the higher rate apply to all sales?','In most tiered plans, only to sales above the target. Check your plan.'),('Is commission taxed differently?','No, it is regular income. US employers may withhold federal tax on bonuses and commissions at a flat 22%.')])
