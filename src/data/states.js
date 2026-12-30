// 州数据 —— refinance 程序化落地页的差异化数据源。
// 每个州注入真实的差异化信息（房价中位数、财产税率、热门城市、市场特点），
// 避免「改个州名」的薄内容。数据为示例值，上线前可用最新抵押数据源核对更新。

export const states = [
  {
    id: 'california',
    name: 'California',
    abbr: 'CA',
    medianHomePrice: 786000,
    propertyTaxLabel: 'relatively low rate (~0.75%) but large on high-priced homes',
    hotspots: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'San Jose'],
    marketNote:
      'California has some of the highest home prices in the nation, so even a small drop in your refinance rate translates into large dollar savings. Jumbo loans are common, and many homeowners refinance to drop PMI or tap equity rather than just lowering the rate.',
    rateContext:
      'Rates in California track the national average closely, but high loan balances mean closing costs as a percentage can be lower than the 2–5% national norm.'
  },
  {
    id: 'texas',
    name: 'Texas',
    abbr: 'TX',
    medianHomePrice: 356000,
    propertyTaxLabel: 'high property tax (~1.7%), one of the highest in the US',
    hotspots: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth'],
    marketNote:
      'Texas has no state income tax, which makes housing affordability attractive, but property taxes are among the highest in the nation. Homeowners often refinance to lower payments and offset rising property tax bills.',
    rateContext:
      'Texas is a popular refinance market thanks to strong population growth and steady home-price appreciation, which helps homeowners build equity to qualify.'
  },
  {
    id: 'florida',
    name: 'Florida',
    abbr: 'FL',
    medianHomePrice: 398000,
    propertyTaxLabel: 'moderate effective property tax rate (~0.9%)',
    hotspots: ['Miami', 'Tampa', 'Orlando', 'Jacksonville', 'Fort Lauderdale'],
    marketNote:
      'Florida\u2019s strong in-migration and rising coastal home values have created large refinance demand. Hurricane risk means homeowners insurance is a major monthly cost, and many refinance to free up cash flow.',
    rateContext:
      'Florida refinance volume is high year-round, driven by both rate-and-term refinances and cash-out refinances to fund renovations.'
  },
  {
    id: 'new-york',
    name: 'New York',
    abbr: 'NY',
    medianHomePrice: 670000,
    propertyTaxLabel: 'high property tax in many counties (varies widely)',
    hotspots: ['New York City', 'Buffalo', 'Rochester', 'Albany', 'Long Island'],
    marketNote:
      'New York state spans wildly different markets — Manhattan co-ops to upstate single-family homes. Co-op and condo refinancing often requires special lender approval, and high property taxes in many counties make lowering the monthly payment a key goal.',
    rateContext:
      'Refinance activity is concentrated in the NYC metro and Long Island, where high balances make small rate movements meaningful.'
  },
  {
    id: 'georgia',
    name: 'Georgia',
    abbr: 'GA',
    medianHomePrice: 325000,
    propertyTaxLabel: 'moderate property tax (~1.0%)',
    hotspots: ['Atlanta', 'Savannah', 'Augusta', 'Columbus', 'Athens'],
    marketNote:
      'Atlanta\u2019s metro keeps growing, supporting steady equity gains and strong refinance demand. Homeowners frequently refinance to shorten the term or consolidate higher-interest debt.',
    rateContext:
      'Georgia offers a robust and competitive lender market, which can mean tighter spreads and more favorable refinance offers.'
  },
  {
    id: 'north-carolina',
    name: 'North Carolina',
    abbr: 'NC',
    medianHomePrice: 348000,
    propertyTaxLabel: 'moderate property tax (~0.8%)',
    hotspots: ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Asheville'],
    marketNote:
      'The Research Triangle and Charlotte are booming, pushing home values up and creating refinance opportunities for homeowners who bought a few years ago and now have meaningful equity.',
    rateContext:
      'North Carolina refinance demand is driven by rapid appreciation in the Piedmont and research hubs.'
  },
  {
    id: 'arizona',
    name: 'Arizona',
    abbr: 'AZ',
    medianHomePrice: 430000,
    propertyTaxLabel: 'low property tax (~0.6%), among the lowest in the US',
    hotspots: ['Phoenix', 'Tucson', 'Mesa', 'Scottsdale', 'Chandler'],
    marketNote:
      'Phoenix and Tucson saw big price run-ups, so many homeowners now have substantial equity. Low property taxes plus rising values make cash-out refinancing popular for renovations and debt consolidation.',
    rateContext:
      'Arizona refinance activity is driven by rapid appreciation and the large number of recent homebuyers looking to drop their rate.'
  },
  {
    id: 'washington',
    name: 'Washington',
    abbr: 'WA',
    medianHomePrice: 645000,
    propertyTaxLabel: 'moderate property tax (~1.0%)',
    hotspots: ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellevue'],
    marketNote:
      'The Seattle metro\u2019s tech-driven economy keeps home prices high. Many refinances here are intended to remove PMI or lower jumbo-loan rates.',
    rateContext:
      'Washington has a large share of jumbo loans given high home values, so refinance savings can be substantial.'
  },
  {
    id: 'illinois',
    name: 'Illinois',
    abbr: 'IL',
    medianHomePrice: 282000,
    propertyTaxLabel: 'very high property tax (~2.1%), among the highest in the US',
    hotspots: ['Chicago', 'Naperville', 'Springfield', 'Peoria', 'Rockford'],
    marketNote:
      'Illinois has some of the highest property taxes in the country, especially in the Chicago metro. Lowering the interest rate through refinancing is a common way to offset high tax bills and reduce the overall monthly payment.',
    rateContext:
      'Refinance demand in Illinois is driven by the desire to cut monthly housing costs in a high-tax environment.'
  },
  {
    id: 'hawaii',
    name: 'Hawaii',
    abbr: 'HI',
    medianHomePrice: 840000,
    propertyTaxLabel: 'very low property tax rate, but on extremely high-priced homes',
    hotspots: ['Honolulu', 'Hilo', 'Kailua', 'Kaneohe', 'Pearl City'],
    marketNote:
      'Hawaii has the highest home prices in the nation, driven by limited land and high construction costs. Refinancing is common to lower payments on large balances or to fund renovations, though jumbo and portfolio loans are often required.',
    rateContext: 'Refinance activity is concentrated on Oahu, with Honolulu dominating volume.'
  },
  {
    id: 'colorado',
    name: 'Colorado',
    abbr: 'CO',
    medianHomePrice: 560000,
    propertyTaxLabel: 'low property tax (~0.5%), among the lowest in the US',
    hotspots: ['Denver', 'Colorado Springs', 'Boulder', 'Fort Collins', 'Aurora'],
    marketNote:
      'Denver and the Front Range have seen strong appreciation, giving many homeowners significant equity. Low property taxes make refinancing for cash-out or rate reduction attractive.',
    rateContext:
      'Colorado refinance activity is supported by rapid equity growth in the Denver metro and beyond.'
  },
  {
    id: 'tennessee',
    name: 'Tennessee',
    abbr: 'TN',
    medianHomePrice: 330000,
    propertyTaxLabel: 'low property tax (~0.7%)',
    hotspots: ['Nashville', 'Memphis', 'Knoxville', 'Chattanooga', 'Clarksville'],
    marketNote:
      'Nashville\u2019s boom has lifted home values across the state. With no state income tax and low property taxes, many homeowners refinance to lower rates or pull cash out for investment properties.',
    rateContext:
      'Tennessee is one of the fastest-growing refinance markets in the Southeast.'
  },
  {
    id: 'pennsylvania',
    name: 'Pennsylvania',
    abbr: 'PA',
    medianHomePrice: 285000,
    propertyTaxLabel: 'moderate-to-high property tax (varies by county)',
    hotspots: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Harrisburg'],
    marketNote:
      'Pennsylvania\u2019s older housing stock and varying county taxes mean refinance goals differ — some homeowners refinance to fund repairs, others to lower payments in high-tax counties.',
    rateContext:
      'Refinance demand is steady across the Philadelphia and Pittsburgh metros and the state\u2019s many smaller markets.'
  },
  {
    id: 'alabama',
    name: 'Alabama',
    abbr: 'AL',
    medianHomePrice: 235000,
    propertyTaxLabel: 'low property tax (~0.4%), among the lowest in the US',
    hotspots: ['Birmingham', 'Huntsville', 'Montgomery', 'Mobile', 'Tuscaloosa'],
    marketNote:
      'Huntsville\u2019s aerospace and defense boom has driven strong appreciation in north Alabama. Low property taxes and affordable home prices make refinancing attractive for lowering payments or freeing cash.',
    rateContext: 'Alabama refinance activity is concentrated around Huntsville and Birmingham\u2019s growing metros.'
  },
  {
    id: 'alaska',
    name: 'Alaska',
    abbr: 'AK',
    medianHomePrice: 365000,
    propertyTaxLabel: 'moderate property tax (varies by borough)',
    hotspots: ['Anchorage', 'Fairbanks', 'Juneau', 'Wasilla', 'Sitka'],
    marketNote:
      'Alaska\u2019s remote geography and higher construction costs shape a unique market. Anchorage dominates refinance volume, and many homeowners refinance to lower payments on relatively expensive housing.',
    rateContext: 'Refinance demand is modest statewide, concentrated in the Anchorage and Mat-Su areas.'
  },
  {
    id: 'arkansas',
    name: 'Arkansas',
    abbr: 'AR',
    medianHomePrice: 220000,
    propertyTaxLabel: 'low property tax (~0.6%)',
    hotspots: ['Little Rock', 'Fayetteville', 'Fort Smith', 'Springdale', 'Jonesboro'],
    marketNote:
      'Northwest Arkansas is one of the fastest-growing regions in the US, lifting home values around Fayetteville and Springdale. Affordable prices plus low property taxes make refinancing to cut rates a common move.',
    rateContext: 'Refinance demand is growing, driven by the booming Northwest Arkansas corridor.'
  },
  {
    id: 'connecticut',
    name: 'Connecticut',
    abbr: 'CT',
    medianHomePrice: 420000,
    propertyTaxLabel: 'high property tax (~1.8%), among the highest in the US',
    hotspots: ['Hartford', 'Bridgeport', 'New Haven', 'Stamford', 'Norwalk'],
    marketNote:
      'Connecticut has some of the highest property taxes in the country, especially near New York City commuter markets in Fairfield County. Refinancing to lower the monthly payment is a common strategy to offset high taxes.',
    rateContext: 'Refinance activity is strongest in the Fairfield County and New Haven metros.'
  },
  {
    id: 'delaware',
    name: 'Delaware',
    abbr: 'DE',
    medianHomePrice: 360000,
    propertyTaxLabel: 'low property tax (~0.6%), among the lowest in the US',
    hotspots: ['Wilmington', 'Dover', 'Newark', 'Middletown', 'Smyrna'],
    marketNote:
      'Delaware\u2019s low property taxes and central East Coast location attract buyers. Many homeowners refinance to lower rates or tap equity for renovations in stable, mature neighborhoods.',
    rateContext: 'Refinance demand is steady, concentrated in New Castle County around Wilmington.'
  },
  {
    id: 'idaho',
    name: 'Idaho',
    abbr: 'ID',
    medianHomePrice: 440000,
    propertyTaxLabel: 'low property tax (~0.6%)',
    hotspots: ['Boise', 'Meridian', 'Idaho Falls', 'Coeur d\u2019Alene', 'Nampa'],
    marketNote:
      'Boise and the Treasure Valley saw one of the country\u2019s fastest price run-ups. Homeowners who bought before the surge now hold substantial equity, making cash-out and rate-and-term refinances both popular.',
    rateContext: 'Refinance demand is high, driven by rapid appreciation across the Boise metro.'
  },
  {
    id: 'indiana',
    name: 'Indiana',
    abbr: 'IN',
    medianHomePrice: 250000,
    propertyTaxLabel: 'moderate property tax (~0.8%)',
    hotspots: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Carmel'],
    marketNote:
      'Indianapolis and its suburbs offer affordable housing with steady appreciation. Refinancing is common to lower rates, fund renovations, or consolidate debt in a low-cost market.',
    rateContext: 'Refinance activity centers on the Indianapolis metro and growing northern cities.'
  },
  {
    id: 'iowa',
    name: 'Iowa',
    abbr: 'IA',
    medianHomePrice: 240000,
    propertyTaxLabel: 'moderate property tax (~1.4%)',
    hotspots: ['Des Moines', 'Cedar Rapids', 'Davenport', 'Iowa City', 'West Des Moines'],
    marketNote:
      'Iowa\u2019s housing market is affordable but property taxes run higher than average. Des Moines drives most refinance activity, with homeowners often refinancing to lower payments or fund home improvements.',
    rateContext: 'Refinance demand is steady, led by the Des Moines and Cedar Rapids metros.'
  },
  {
    id: 'kansas',
    name: 'Kansas',
    abbr: 'KS',
    medianHomePrice: 250000,
    propertyTaxLabel: 'moderate property tax (~1.3%)',
    hotspots: ['Wichita', 'Overland Park', 'Kansas City', 'Topeka', 'Lawrence'],
    marketNote:
      'The Kansas side of the Kansas City metro and Wichita offer affordable prices and stable markets. Homeowners refinance to lock in lower rates or consolidate debt.',
    rateContext: 'Refinance activity is concentrated in Johnson County and the Wichita metro.'
  },
  {
    id: 'kentucky',
    name: 'Kentucky',
    abbr: 'KY',
    medianHomePrice: 230000,
    propertyTaxLabel: 'low property tax (~0.8%)',
    hotspots: ['Louisville', 'Lexington', 'Bowling Green', 'Owensboro', 'Covington'],
    marketNote:
      'Kentucky\u2019s low cost of living and low property taxes keep housing affordable. Louisville and Lexington lead refinance demand, with homeowners often refinancing to tap equity or lower payments.',
    rateContext: 'Refinance activity is steady across the Louisville, Lexington and Bowling Green metros.'
  },
  {
    id: 'louisiana',
    name: 'Louisiana',
    abbr: 'LA',
    medianHomePrice: 225000,
    propertyTaxLabel: 'low property tax (~0.6%), among the lowest in the US',
    hotspots: ['New Orleans', 'Baton Rouge', 'Shreveport', 'Lafayette', 'Lake Charles'],
    marketNote:
      'Louisiana\u2019s low property taxes and affordable housing make it a budget-friendly market. Hurricane and flood risk shape insurance costs, so some homeowners refinance to free up monthly cash flow.',
    rateContext: 'Refinance demand is moderate, led by New Orleans and Baton Rouge.'
  },
  {
    id: 'maine',
    name: 'Maine',
    abbr: 'ME',
    medianHomePrice: 385000,
    propertyTaxLabel: 'moderate-to-high property tax (~1.3%)',
    hotspots: ['Portland', 'Lewiston', 'Bangor', 'Auburn', 'South Portland'],
    marketNote:
      'Southern Maine, especially the Portland area, has seen strong price growth from in-migration. Homeowners refinance to lower rates or tap equity for energy-efficient renovations.',
    rateContext: 'Refinance activity is concentrated in the Portland metro and southern coastal towns.'
  },
  {
    id: 'maryland',
    name: 'Maryland',
    abbr: 'MD',
    medianHomePrice: 395000,
    propertyTaxLabel: 'moderate property tax (~1.0%), higher near DC',
    hotspots: ['Baltimore', 'Columbia', 'Silver Spring', 'Rockville', 'Annapolis'],
    marketNote:
      'The DC suburbs drive most of Maryland\u2019s refinance volume, with high home values and jumbo loans. Homeowners refinance to lower payments or access equity in high-demand commuter markets.',
    rateContext: 'Refinance demand is strongest in Montgomery and Howard counties near the DC border.'
  },
  {
    id: 'massachusetts',
    name: 'Massachusetts',
    abbr: 'MA',
    medianHomePrice: 620000,
    propertyTaxLabel: 'moderate property tax (~1.1%)',
    hotspots: ['Boston', 'Worcester', 'Springfield', 'Cambridge', 'Lowell'],
    marketNote:
      'The Boston metro\u2019s high home prices and strong job market make it a major refinance market. Jumbo loans are common, and a small rate drop can mean large monthly savings.',
    rateContext: 'Refinance activity is concentrated in the Boston metro and inner suburbs.'
  },
  {
    id: 'michigan',
    name: 'Michigan',
    abbr: 'MI',
    medianHomePrice: 245000,
    propertyTaxLabel: 'moderate-to-high property tax (~1.3%)',
    hotspots: ['Detroit', 'Grand Rapids', 'Ann Arbor', 'Lansing', 'Warren'],
    marketNote:
      'Grand Rapids and Ann Arbor lead growth, while Detroit offers affordable entry points. Homeowners refinance to lower rates, fund renovations, or eliminate PMI.',
    rateContext: 'Refinance demand is steady across the Grand Rapids, Ann Arbor and Detroit metros.'
  },
  {
    id: 'minnesota',
    name: 'Minnesota',
    abbr: 'MN',
    medianHomePrice: 335000,
    propertyTaxLabel: 'moderate property tax (~1.1%)',
    hotspots: ['Minneapolis', 'St. Paul', 'Rochester', 'Duluth', 'Bloomington'],
    marketNote:
      'The Twin Cities metro drives Minnesota\u2019s refinance market with a stable economy and steady appreciation. Homeowners refinance to lower rates, fund renovations, or consolidate debt.',
    rateContext: 'Refinance activity is concentrated in the Minneapolis\u2013St. Paul metro.'
  },
  {
    id: 'mississippi',
    name: 'Mississippi',
    abbr: 'MS',
    medianHomePrice: 190000,
    propertyTaxLabel: 'low property tax (~0.8%)',
    hotspots: ['Jackson', 'Gulfport', 'Southaven', 'Hattiesburg', 'Biloxi'],
    marketNote:
      'Mississippi has some of the most affordable housing in the US. Homeowners refinance to lower rates, tap equity for repairs, or consolidate debt in a low-cost market.',
    rateContext: 'Refinance demand is modest, led by Jackson, Gulfport and the Memphis suburbs.'
  },
  {
    id: 'missouri',
    name: 'Missouri',
    abbr: 'MO',
    medianHomePrice: 240000,
    propertyTaxLabel: 'moderate property tax (~0.9%)',
    hotspots: ['St. Louis', 'Kansas City', 'Springfield', 'Columbia', 'Independence'],
    marketNote:
      'St. Louis and Kansas City anchor Missouri\u2019s affordable market. Homeowners refinance to lock in lower rates, fund renovations, or pull cash out of steadily appreciating homes.',
    rateContext: 'Refinance activity is steady across the St. Louis and Kansas City metros.'
  },
  {
    id: 'montana',
    name: 'Montana',
    abbr: 'MT',
    medianHomePrice: 470000,
    propertyTaxLabel: 'low property tax (~0.8%)',
    hotspots: ['Billings', 'Missoula', 'Bozeman', 'Helena', 'Great Falls'],
    marketNote:
      'Bozeman and Missoula saw rapid price growth from Western in-migration. Homeowners who bought earlier now hold significant equity, making cash-out refinancing popular.',
    rateContext: 'Refinance demand is high in the Bozeman, Missoula and Billings metros.'
  },
  {
    id: 'nebraska',
    name: 'Nebraska',
    abbr: 'NE',
    medianHomePrice: 270000,
    propertyTaxLabel: 'moderate-to-high property tax (~1.6%)',
    hotspots: ['Omaha', 'Lincoln', 'Bellevue', 'Grand Island', 'Kearney'],
    marketNote:
      'Nebraska\u2019s housing is affordable but property taxes run higher than average. Omaha and Lincoln lead refinance demand, with homeowners refinancing to lower payments or fund improvements.',
    rateContext: 'Refinance activity is concentrated in the Omaha and Lincoln metros.'
  },
  {
    id: 'nevada',
    name: 'Nevada',
    abbr: 'NV',
    medianHomePrice: 440000,
    propertyTaxLabel: 'low property tax (~0.6%), among the lowest in the US',
    hotspots: ['Las Vegas', 'Henderson', 'Reno', 'North Las Vegas', 'Sparks'],
    marketNote:
      'Las Vegas and Reno saw dramatic price swings over the years, leaving many homeowners with equity to tap. Low property taxes plus no state income tax make cash-out refinancing attractive.',
    rateContext: 'Refinance demand is high in the Las Vegas and Reno metros.'
  },
  {
    id: 'new-hampshire',
    name: 'New Hampshire',
    abbr: 'NH',
    medianHomePrice: 455000,
    propertyTaxLabel: 'very high property tax (~1.9%), often compensating for no income tax',
    hotspots: ['Manchester', 'Nashua', 'Concord', 'Dover', 'Portsmouth'],
    marketNote:
      'New Hampshire has no income or sales tax, but property taxes are among the highest in the nation. Southern New Hampshire, in Boston\u2019s orbit, drives refinance demand as homeowners lower payments to offset high taxes.',
    rateContext: 'Refinance activity is strongest in the Manchester\u2013Nashua commuter corridor.'
  },
  {
    id: 'new-jersey',
    name: 'New Jersey',
    abbr: 'NJ',
    medianHomePrice: 500000,
    propertyTaxLabel: 'very high property tax (~2.2%), the highest in the US',
    hotspots: ['Newark', 'Jersey City', 'Trenton', 'Paterson', 'Edison'],
    marketNote:
      'New Jersey has the highest property taxes in the country. Refinancing to cut the mortgage payment is a primary strategy for homeowners trying to reduce their total monthly burden.',
    rateContext: 'Refinance demand is heavy across North Jersey and the NYC commuter suburbs.'
  },
  {
    id: 'new-mexico',
    name: 'New Mexico',
    abbr: 'NM',
    medianHomePrice: 320000,
    propertyTaxLabel: 'low property tax (~0.7%)',
    hotspots: ['Albuquerque', 'Las Cruces', 'Santa Fe', 'Rio Rancho', 'Farmington'],
    marketNote:
      'Albuquerque anchors New Mexico\u2019s market, while Santa Fe commands premium prices. Low property taxes and moderate prices make refinancing to lower rates a straightforward win for many homeowners.',
    rateContext: 'Refinance activity is concentrated in the Albuquerque and Santa Fe metros.'
  },
  {
    id: 'north-dakota',
    name: 'North Dakota',
    abbr: 'ND',
    medianHomePrice: 265000,
    propertyTaxLabel: 'moderate property tax (~1.0%)',
    hotspots: ['Fargo', 'Bismarck', 'Grand Forks', 'Minot', 'West Fargo'],
    marketNote:
      'Fargo\u2019s steady growth and affordable housing support a stable refinance market. Homeowners refinance to lower rates, fund renovations, or consolidate debt.',
    rateContext: 'Refinance demand is steady, led by the Fargo and Bismarck metros.'
  },
  {
    id: 'ohio',
    name: 'Ohio',
    abbr: 'OH',
    medianHomePrice: 240000,
    propertyTaxLabel: 'moderate property tax (~1.3%)',
    hotspots: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron'],
    marketNote:
      'Columbus\u2019s rapid growth and affordable housing drive strong refinance demand. Cleveland and Cincinnati offer mature markets where homeowners refinance to lower rates or fund repairs.',
    rateContext: 'Refinance activity centers on Columbus, Cleveland and Cincinnati.'
  },
  {
    id: 'oklahoma',
    name: 'Oklahoma',
    abbr: 'OK',
    medianHomePrice: 200000,
    propertyTaxLabel: 'low property tax (~0.9%)',
    hotspots: ['Oklahoma City', 'Tulsa', 'Norman', 'Broken Arrow', 'Edmond'],
    marketNote:
      'Oklahoma offers some of the most affordable housing in the US. Oklahoma City and Tulsa lead refinance demand as homeowners lower rates or tap modest equity gains.',
    rateContext: 'Refinance activity is steady across the Oklahoma City and Tulsa metros.'
  },
  {
    id: 'oregon',
    name: 'Oregon',
    abbr: 'OR',
    medianHomePrice: 490000,
    propertyTaxLabel: 'moderate property tax (~0.9%)',
    hotspots: ['Portland', 'Eugene', 'Salem', 'Bend', 'Hillsboro'],
    marketNote:
      'Portland and Bend saw strong appreciation, leaving many homeowners with significant equity. Homeowners refinance to lower rates, eliminate PMI, or fund renovations.',
    rateContext: 'Refinance demand is high in the Portland metro and Central Oregon.'
  },
  {
    id: 'rhode-island',
    name: 'Rhode Island',
    abbr: 'RI',
    medianHomePrice: 430000,
    propertyTaxLabel: 'high property tax (~1.4%)',
    hotspots: ['Providence', 'Warwick', 'Cranston', 'Pawtucket', 'East Providence'],
    marketNote:
      'Rhode Island\u2019s compact, mature housing stock and high property taxes make refinancing to lower the monthly payment a common goal. Providence anchors most activity.',
    rateContext: 'Refinance demand is steady, concentrated in the Providence metro.'
  },
  {
    id: 'south-carolina',
    name: 'South Carolina',
    abbr: 'SC',
    medianHomePrice: 315000,
    propertyTaxLabel: 'low property tax (~0.6%), among the lowest in the US',
    hotspots: ['Charleston', 'Columbia', 'Greenville', 'Myrtle Beach', 'Spartanburg'],
    marketNote:
      'Charleston and Greenville are booming, lifting home values statewide. Low property taxes plus rapid appreciation make both rate-and-term and cash-out refinancing popular.',
    rateContext: 'Refinance demand is high in the Charleston, Greenville and Columbia metros.'
  },
  {
    id: 'south-dakota',
    name: 'South Dakota',
    abbr: 'SD',
    medianHomePrice: 280000,
    propertyTaxLabel: 'moderate property tax (~1.1%)',
    hotspots: ['Sioux Falls', 'Rapid City', 'Aberdeen', 'Brookings', 'Watertown'],
    marketNote:
      'Sioux Falls\u2019s steady growth and affordable housing support a stable market. Homeowners refinance to lower rates, fund renovations, or consolidate debt.',
    rateContext: 'Refinance activity is concentrated in the Sioux Falls and Rapid City metros.'
  },
  {
    id: 'utah',
    name: 'Utah',
    abbr: 'UT',
    medianHomePrice: 520000,
    propertyTaxLabel: 'low property tax (~0.6%)',
    hotspots: ['Salt Lake City', 'Provo', 'West Valley City', 'Ogden', 'St. George'],
    marketNote:
      'Utah\u2019s rapid population growth spiked home prices, especially along the Wasatch Front. Many homeowners hold substantial equity, driving high rates of cash-out and rate-and-term refinancing.',
    rateContext: 'Refinance demand is very high across Salt Lake City, Provo and St. George.'
  },
  {
    id: 'vermont',
    name: 'Vermont',
    abbr: 'VT',
    medianHomePrice: 385000,
    propertyTaxLabel: 'high property tax (~1.7%)',
    hotspots: ['Burlington', 'Essex', 'South Burlington', 'Rutland', 'Montpelier'],
    marketNote:
      'Vermont\u2019s small, mature housing stock and high property taxes make refinancing to lower the monthly payment attractive. Burlington leads most refinance activity.',
    rateContext: 'Refinance demand is modest, concentrated in the Burlington metro.'
  },
  {
    id: 'virginia',
    name: 'Virginia',
    abbr: 'VA',
    medianHomePrice: 395000,
    propertyTaxLabel: 'low property tax (~0.8%)',
    hotspots: ['Virginia Beach', 'Norfolk', 'Richmond', 'Alexandria', 'Arlington'],
    marketNote:
      'Northern Virginia, in DC\u2019s orbit, drives most refinance volume with high home values. Richmond and the Hampton Roads area contribute steady demand from a defense and government workforce.',
    rateContext: 'Refinance activity is strongest in Northern Virginia and the Richmond metro.'
  },
  {
    id: 'west-virginia',
    name: 'West Virginia',
    abbr: 'WV',
    medianHomePrice: 165000,
    propertyTaxLabel: 'low property tax (~0.6%), among the lowest in the US',
    hotspots: ['Charleston', 'Huntington', 'Morgantown', 'Parkersburg', 'Wheeling'],
    marketNote:
      'West Virginia has the most affordable housing in the US. Homeowners refinance to lower rates, tap equity for repairs, or consolidate debt in a low-cost market.',
    rateContext: 'Refinance demand is modest, led by Charleston, Huntington and Morgantown.'
  },
  {
    id: 'wisconsin',
    name: 'Wisconsin',
    abbr: 'WI',
    medianHomePrice: 290000,
    propertyTaxLabel: 'moderate-to-high property tax (~1.5%)',
    hotspots: ['Milwaukee', 'Madison', 'Green Bay', 'Kenosha', 'Racine'],
    marketNote:
      'Madison and Milwaukee anchor Wisconsin\u2019s market, with property taxes on the higher side. Homeowners often refinance to lower payments or fund renovations in mature neighborhoods.',
    rateContext: 'Refinance activity is steady across the Madison and Milwaukee metros.'
  },
  {
    id: 'wyoming',
    name: 'Wyoming',
    abbr: 'WY',
    medianHomePrice: 340000,
    propertyTaxLabel: 'low property tax (~0.6%), among the lowest in the US',
    hotspots: ['Cheyenne', 'Casper', 'Laramie', 'Gillette', 'Jackson'],
    marketNote:
      'Wyoming has no state income tax and low property taxes. Jackson commands premium prices, while Cheyenne and Casper offer affordable housing where refinancing to lower rates is straightforward.',
    rateContext: 'Refinance demand is modest, spread across Cheyenne, Casper and Laramie.'
  }
]

export function getStateById(id) {
  return states.find((s) => s.id === id)
}
