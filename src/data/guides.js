// 长尾攻略落地页 —— 程序化 SEO 的核心扩流手段。
// 每个条目一个「用户真实在搜的具体问题」长尾词，标题直接用搜索原句。
// 页面内嵌对应工具（toolId），实现「工具联动」，提升停留时长与转化。

export const guides = [
  {
    id: 'calculate-monthly-loan-payment',
    slug: 'how-to-calculate-monthly-loan-payment',
    toolId: 'loan-calculator',
    title: 'How to Calculate Monthly Loan Payments (Formula & Examples)',
    description:
      'Calculate fixed monthly payments with a free loan calculator. Compare a $20,000 loan over 48 or 60 months, see the first payment split and handle 0% interest.',
    h1: 'How to Calculate Your Monthly Loan Payment',
    keywords: [
      'how to calculate monthly loan payment',
      'loan payment formula',
      'calculate monthly payment on loan',
      'mortgage payment formula',
      'car loan monthly payment'
    ],
    intro: 'To calculate a fixed monthly loan payment, use the amount borrowed, the annual interest rate and the number of payments. For example, borrowing $20,000 at 6% for 60 months costs $386.66 a month in principal and interest. Try the matching Auto example below.',
    sections: [
      {
        h: 'How to calculate a loan payment by hand',
        p: 'For a fully amortizing fixed-rate loan with equal payments at the end of each month, use M = P × r ÷ [1 − (1 + r)^(−n)]. P is the amount financed after any down payment. Divide the annual percentage number by 1,200 to get the monthly rate r. Use the number of months for n. For 6% over five years, r = 6 ÷ 1,200 = 0.005 and n = 5 × 12 = 60.'
      },
      {
        h: 'Where the first $386.66 goes',
        p: 'Substitute the numbers: $20,000 × 0.005 ÷ [1 − (1.005)^(−60)] ≈ $386.66. The first month costs $100 in interest because $20,000 × 0.005 = $100. The remaining $286.66 reduces the debt to about $19,713.34. The next interest charge is about $98.57. Open the amortization highlights to follow the balance month by month.'
      },
      {
        h: 'Compare 48 and 60 months on the same $20,000 loan',
        p: 'Choose Auto · 48 months for a payment of $469.70 and total interest of $2,545.63. Choose Auto · 60 months for $386.66 a month and $3,199.36 in interest. The longer term frees up about $83 each month but adds $653.73 in interest. Both examples assume the same 6% rate and no fees.'
      },
      {
        h: 'What if the interest rate is zero?',
        p: 'Divide the principal by the number of payments. The standard interest formula would divide by zero. Choose 0% · 12 months to check that $1,200 ÷ 12 gives $100 each month and no interest.'
      },
      {
        h: 'How to check a mortgage quote',
        p: 'Choose Home · 30 years to see $200,000 at 6.5% over 360 payments. Principal and interest come to $1,264.14 per month. The first payment includes about $1,083.33 in interest. Compare this result with the principal and interest line on the quote. Taxes and insurance can make the amount actually due higher.'
      }
    ],
    faq: [
      { q: 'What is the spreadsheet formula for monthly loan payments?', a: 'For the five-year example, enter =PMT(6%/12,60,-20000) in Excel or Google Sheets. The negative principal makes the payment display as a positive amount.' },
      { q: 'How do I enter a loan lasting 42 months?', a: 'Select Months and enter 42. That is equivalent to 3.5 years. Changing units converts the existing term.' },
      { q: 'Why does multiplying my displayed payment by 60 give a different total?', a: 'The calculator keeps the full payment precision until the final result. Multiplying $386.66 by 60 gives $23,199.60. Using the unrounded amount gives $23,199.36. A lender may adjust the last payment for rounding.' }
    ]
  },
  {
    id: 'compound-interest-growth',
    slug: 'how-does-compound-interest-work',
    toolId: 'interest-calculator',
    title: 'How Does Compound Interest Work? Explained with a Calculator',
    description:
      'Understand how compound interest grows your savings, the formula behind it, and why compounding frequency matters. Includes a free compound interest calculator.',
    h1: 'How Does Compound Interest Work?',
    keywords: [
      'how does compound interest work',
      'compound interest explained',
      'compound interest formula',
      'compound interest on savings',
      'daily vs monthly compounding'
    ],
    intro:
      'Compound interest is often called "the eighth wonder of the world" — and for good reason. It\u2019s the effect of earning interest on your interest, and it\u2019s the single biggest driver of long-term wealth growth. Here\u2019s how it works and how to use it.',
    sections: [
      {
        h: 'The core idea',
        p: 'Simple interest earns a return only on your original principal. Compound interest earns a return on your principal plus the interest already accumulated. Each compounding period, your balance grows a little faster than the last — the growth curve bends upward over time instead of staying straight.'
      },
      {
        h: 'The formula',
        p: 'Compound interest is calculated as A = P × (1 + r/n)^(n×t), where P is the starting principal, r is the annual rate as a decimal, n is the number of times interest compounds per year, and t is the number of years. The more frequently interest compounds (n), the faster your money grows.'
      },
      {
        h: 'Why frequency matters',
        p: 'A $10,000 deposit at 5% for 10 years grows to about $16,289 with annual compounding, but about $16,486 with daily compounding. The difference looks small early on but widens dramatically over decades because the growth is exponential, not linear.'
      },
      {
        h: 'Time is your biggest advantage',
        p: 'Because compound growth is exponential, your earliest contributions do the heaviest lifting. Starting ten years earlier can double your final balance even with smaller monthly contributions. This is why financial advisors stress starting young — even with small amounts.'
      },
      {
        h: 'Model your own scenario',
        p: 'Use the calculator below to enter your starting amount, rate, time horizon, compounding frequency and any regular contributions to see your money\u2019s future value.'
      }
    ],
    faq: [
      {
        q: 'What is the difference between simple and compound interest?',
        a: 'Simple interest earns only on the original principal. Compound interest earns on the principal plus previously earned interest, so the balance accelerates over time.'
      },
      {
        q: 'Is daily or monthly compounding better?',
        a: 'Daily compounding grows money slightly faster than monthly because interest is credited more often. Over long periods the difference can be meaningful.'
      },
      {
        q: 'How can I calculate compound interest myself?',
        a: 'Use the formula A = P(1 + r/n)^(nt), or simply enter your numbers into the free calculator above.'
      }
    ]
  },
  {
    id: 'calculate-profit-margin',
    slug: 'how-to-calculate-profit-margin',
    toolId: 'profit-calculator',
    title: 'How to Calculate Profit Margin: Gross, Net & Markup',
    description:
      'Learn how to calculate profit margin, markup and net profit for your products or services, with formulas and a free instant calculator for sellers.',
    h1: 'How to Calculate Profit Margin',
    keywords: [
      'how to calculate profit margin',
      'profit margin formula',
      'markup vs margin',
      'gross profit margin',
      'net profit margin for ecommerce'
    ],
    intro:
      'A $100 order can show $60 in gross profit and still leave only $38 after other costs. Use this example to see which expenses belong in each field.',
    sections: [
      {
        h: 'The basic formulas',
        p: 'Gross profit is revenue minus the cost of goods sold. Divide gross profit by revenue for gross margin, or by the cost of goods sold for markup. Multiply each ratio by 100 to express it as a percentage.'
      },
      {
        h: 'Gross vs net margin',
        p: 'Enter a cost price of 40 and a sell price of 100. Gross profit is $60. Gross margin is 60% and markup is 150%. Both use the same $60 profit but divide by different amounts.'
      },
      {
        h: 'Account for the cost of each order',
        p: 'Assume $8 shipping, $4 selling fees and $10 advertising per order. Enter their sum, 22, in Additional costs. The calculator shows $38 and 38% after those costs. Its net figure only includes the expenses you enter.'
      },
      {
        h: 'Check a lower selling price',
        p: 'Keep the same dollar costs and reduce revenue to $80. Profit after the listed costs falls to $18, or 22.5% of sales. If fees depend on price, recompute them before entering the new total.'
      }
    ],
    faq: [
      {
        q: 'What is the formula for profit margin?',
        a: 'Profit margin = (Revenue − Cost) ÷ Revenue × 100. For net margin, subtract all operating costs from revenue first.'
      },
      {
        q: 'What is the difference between markup and margin?',
        a: 'Markup is profit divided by cost; margin is profit divided by revenue. A 50% markup equals a 33.3% margin.'
      },
      {
        q: 'What is a good net profit margin for ecommerce?',
        a: 'There is no universal target. Compare orders using the same cost definitions and check whether total earnings cover overhead, returns and other expenses.'
      }
    ]
  },
  {
    id: 'days-between-two-dates',
    slug: 'how-many-days-between-two-dates',
    toolId: 'date-calculator',
    title: 'How Many Days Between Two Dates? Free Date Calculator',
    description:
      'Quickly find the number of days, weeks and months between any two dates, or add days to a date. Free instant date calculator with no signup.',
    h1: 'How Many Days Are Between Two Dates?',
    keywords: [
      'how many days between two dates',
      'days between dates calculator',
      'date difference calculator',
      'add days to date',
      'count days between dates'
    ],
    intro:
      'From counting down to a deadline to calculating an employee\u2019s tenure or a project\u2019s duration, you often need to know exactly how many days fall between two dates. Here\u2019s how to do it reliably, plus a free tool to make it instant.',
    sections: [
      {
        h: 'Why manual counting goes wrong',
        p: 'Counting days on a calendar is error-prone: months have different lengths, leap years add a day, and it\u2019s easy to make off-by-one mistakes about whether to include the start or end date. A proper date calculator handles all of this for you.'
      },
      {
        h: 'Include or exclude the endpoints',
        p: 'The number you get depends on whether you count both the start and end dates. For most "days between" questions (like "how many days until my deadline"), you count the gap excluding the start date. Our tool counts the gap between the two dates, which handles this consistently.'
      },
      {
        h: 'Adding and subtracting time',
        p: 'You can also add or subtract days, weeks, months and years to a date — useful for calculating a due date 30 days from now, finding a date 6 months out, or working backward from a deadline.'
      },
      {
        h: 'Try it below',
        p: 'Pick two dates to see the exact number of days, weeks and months between them, or switch modes to add/subtract time from any date.'
      }
    ],
    faq: [
      {
        q: 'How do I count the days between two dates?',
        a: 'Select a start date and an end date, and the calculator shows the exact number of days, weeks and months between them.'
      },
      {
        q: 'Do leap years affect the calculation?',
        a: 'Yes. The calculator automatically accounts for leap years and the different lengths of each month.'
      },
      {
        q: 'Can I add business days only?',
        a: 'This version counts calendar days. For business days, exclude weekends manually or check back as a workdays mode is added.'
      }
    ]
  },
  {
    id: 'calculate-bmi',
    slug: 'how-to-calculate-bmi',
    toolId: 'bmi-calculator',
    title: 'How to Calculate BMI: Formula, Ranges & Free Calculator',
    description:
      'Learn the BMI formula for metric and imperial units, what the healthy range is, and calculate your own BMI instantly with a free tool.',
    h1: 'How to Calculate Your BMI',
    keywords: [
      'how to calculate bmi',
      'bmi formula',
      'body mass index calculator',
      'healthy bmi range',
      'bmi metric and imperial'
    ],
    intro:
      'Body Mass Index (BMI) is a quick screening tool that estimates whether your weight is in a healthy range for your height. It isn\u2019t a perfect measure of health, but it\u2019s useful and widely used. Here\u2019s how it\u2019s calculated and what your number means.',
    sections: [
      {
        h: 'The formula (metric and imperial)',
        p: 'In metric units, BMI = weight (kg) ÷ height (m)². In imperial units, BMI = 703 × weight (lb) ÷ height (in)². Both give the same result, so use whichever unit system you\u2019re comfortable with.'
      },
      {
        h: 'The BMI ranges',
        p: 'For most adults, the categories are: under 18.5 is underweight, 18.5 to 24.9 is healthy weight, 25.0 to 29.9 is overweight, and 30.0 or above is obese. These ranges apply to adult men and women the same way.'
      },
      {
        h: 'What BMI does not tell you',
        p: 'BMI does not distinguish muscle from fat, so very muscular people can register as "overweight" despite being healthy. It also doesn\u2019t show where body fat is distributed. Use it as a rough screening tool alongside other measures like waist circumference, and consult a professional for medical advice.'
      },
      {
        h: 'Calculate yours',
        p: 'Enter your height and weight below in either metric or imperial units to see your BMI and its category.'
      }
    ],
    faq: [
      {
        q: 'What is the formula for BMI?',
        a: 'Metric: weight (kg) ÷ height (m)². Imperial: 703 × weight (lb) ÷ height (in)².'
      },
      {
        q: 'What BMI is considered healthy?',
        a: 'For most adults, a BMI between 18.5 and 24.9 is considered a healthy weight.'
      },
      {
        q: 'Is BMI accurate for everyone?',
        a: 'No. It does not differentiate muscle from fat and may misclassify muscular people. Use it as a screening tool, not a diagnosis.'
      }
    ]
  },
  {
    id: 'calculate-sales-tax',
    slug: 'how-to-calculate-sales-tax',
    toolId: 'tax-estimator',
    title: 'How to Calculate Sales Tax: Simple Formula & Calculator',
    description:
      'Learn how to calculate sales tax and find the price before tax, with a clear formula and a free instant sales tax calculator.',
    h1: 'How to Calculate Sales Tax',
    keywords: [
      'how to calculate sales tax',
      'sales tax formula',
      'calculate tax on a purchase',
      'reverse sales tax',
      'price before tax calculator'
    ],
    intro:
      'Sales tax is added to most purchases in the US, but the exact rate varies by state and locality. Knowing how to calculate it — both adding tax and working backward to find the pre-tax price — is useful for budgeting and bookkeeping.',
    sections: [
      {
        h: 'The formula',
        p: 'To add sales tax: Tax = Price × Rate, then Total = Price + Tax. For example, an $80 item at an 8.25% rate has $80 × 0.0825 = $6.60 in tax, for a total of $86.60. To find the price before tax from a total, divide: Pre-tax price = Total ÷ (1 + Rate).'
      },
      {
        h: 'Finding your rate',
        p: 'The US has no federal sales tax, so state and local rates combine to form your total rate. Combined rates typically range from about 5% to over 9%. Your receipt or an online checkout usually shows the exact combined rate applied.'
      },
      {
        h: 'Reverse calculation',
        p: 'If a receipt shows only the total, you can recover the pre-tax amount by dividing by (1 + Rate). This is handy for expense reports and separating the tax portion from the goods.'
      },
      {
        h: 'Calculate it now',
        p: 'Enter your price and tax rate below — or switch to reverse mode to find the price before tax from a total.'
      }
    ],
    faq: [
      {
        q: 'What is the formula to calculate sales tax?',
        a: 'Tax = Price × Tax rate. Add that to the price for the total. To find pre-tax price from a total, divide by (1 + rate).'
      },
      {
        q: 'Which sales tax rate should I use?',
        a: 'Use your combined state + local rate. Check your receipt or the checkout total for the exact rate applied to your location.'
      },
      {
        q: 'How do I find the price before tax?',
        a: 'Divide the total by (1 + tax rate). For example, $108 at 8% tax means the pre-tax price was $100.'
      }
    ]
  },
  {
    id: 'mortgage-affordability',
    slug: 'how-much-mortgage-can-i-afford',
    toolId: 'loan-calculator',
    title: 'How Much Mortgage Can I Afford? Rules, Ratios & Calculator',
    description:
      'Learn the 28/36 rule and how lenders decide how much mortgage you can afford. Includes a free calculator to work out your monthly payment.',
    h1: 'How Much Mortgage Can I Afford?',
    keywords: [
      'how much mortgage can i afford',
      'mortgage affordability calculator',
      'how much house can i afford',
      '28 36 rule mortgage',
      'debt to income ratio mortgage'
    ],
    intro:
      'Before you start house hunting, you need to know your budget. Lenders use specific ratios to decide how much they\u2019ll lend, and understanding them helps you avoid overextending yourself. Here\u2019s how the math works and how to apply it.',
    sections: [
      {
        h: 'The 28/36 rule',
        p: 'The most common rule of thumb is the 28/36 rule. It says your monthly housing costs (mortgage payment, property tax and insurance) should not exceed 28% of your gross monthly income, and your total debt payments (housing plus car loans, student loans, and credit cards) should not exceed 36%. This keeps your budget from being stretched too thin.'
      },
      {
        h: 'How lenders actually decide',
        p: 'Lenders look at your debt-to-income (DTI) ratio, credit score, and down payment. A conventional mortgage typically allows a DTI up to around 43%, but a lower DTI gets you better rates. Your down payment size also matters — 20% or more avoids private mortgage insurance (PMI).'
      },
      {
        h: 'A worked example',
        p: 'If your household earns $6,000 a month before tax, the 28% rule means your housing payment should stay under about $1,680 a month, and the 36% rule means your total debts should stay under $2,160. Use the calculator below to see how different loan amounts and rates translate into monthly payments.'
      },
      {
        h: 'Run your own numbers',
        p: 'Enter a loan amount, interest rate and term below to see your exact monthly payment. Try to keep that payment within 28% of your gross monthly income.'
      }
    ],
    faq: [
      {
        q: 'What is the 28/36 rule for buying a house?',
        a: 'It says housing costs should be under 28% of gross monthly income, and total debt payments under 36%.',
      },
      {
        q: 'What debt-to-income ratio do lenders want?',
        a: 'Conventional loans typically cap DTI near 43%, but 36% or lower gets you more favorable terms and rates.'
      },
      {
        q: 'How much down payment do I need?',
        a: '20% avoids PMI, but many programs accept 3–5% down. A larger down payment lowers your monthly payment and total interest.'
      }
    ]
  },
  {
    id: 'mortgage-down-payment',
    slug: 'how-much-down-payment-for-a-house',
    toolId: 'loan-calculator',
    title: 'How Much Down Payment Do You Need for a House?',
    description:
      'Understand down payment requirements by loan type (conventional, FHA, VA), how it affects your monthly payment, and use a free mortgage calculator.',
    h1: 'How Much Down Payment Do You Need for a House?',
    keywords: [
      'how much down payment for a house',
      'down payment on a house',
      'minimum down payment mortgage',
      'fha down payment',
      '20 percent down payment'
    ],
    intro:
      'The down payment is usually the biggest hurdle for first-time buyers, but the amount you need varies a lot by loan type. Here\u2019s what to expect and how your down payment size affects your monthly costs.',
    sections: [
      {
        h: 'Down payment by loan type',
        p: 'Conventional loans usually require 3–5% down minimum, but 20% down lets you avoid private mortgage insurance (PMI). FHA loans allow as little as 3.5% down but require mortgage insurance premiums. VA loans (for eligible veterans) and some USDA loans allow 0% down.'
      },
      {
        h: 'Why the down payment size matters',
        p: 'The larger your down payment, the smaller the amount you borrow — which means a lower monthly payment and less total interest over the life of the loan. On a $300,000 home at 6.5% over 30 years, going from 5% to 20% down cuts the loan amount by $45,000 and saves roughly $25,000 or more in interest.'
      },
      {
        h: 'The PMI tradeoff',
        p: 'If you put down less than 20% on a conventional loan, you\u2019ll pay PMI, which can add $50–$150 or more to your monthly payment. That\u2019s why many buyers aim for 20%. PMI is removed once you reach 20% equity.'
      },
      {
        h: 'Model your scenario',
        p: 'Use the calculator below to see how your loan amount (home price minus down payment) translates into a monthly payment, and how the term and rate change your total cost.'
      }
    ],
    faq: [
      {
        q: 'What is the minimum down payment for a house?',
        a: 'As low as 3% for conventional loans, 3.5% for FHA, and 0% for VA and some USDA loans.'
      },
      {
        q: 'Is 20% down necessary?',
        a: 'No. It\u2019s only required to avoid PMI on conventional loans. Many buyers put down less and pay PMI until they reach 20% equity.'
      },
      {
        q: 'How does a bigger down payment help?',
        a: 'It lowers the loan amount, which reduces your monthly payment and the total interest you pay over the life of the mortgage.'
      }
    ]
  },
  {
    id: 'amortization-schedule',
    slug: 'what-is-an-amortization-schedule',
    toolId: 'loan-calculator',
    title: 'What Is an Amortization Schedule? Explained with Calculator',
    description:
      'Learn what an amortization schedule is, how principal and interest shift over time, and generate one instantly with a free loan calculator.',
    h1: 'What Is an Amortization Schedule?',
    keywords: [
      'what is an amortization schedule',
      'amortization schedule calculator',
      'loan amortization schedule',
      'mortgage amortization',
      'principal vs interest'
    ],
    intro:
      'An amortization schedule is a table that shows how every loan payment is split between principal and interest over the life of the loan. Understanding it helps you see the true cost of borrowing and where extra payments help most.',
    sections: [
      {
        h: 'How it works',
        p: 'Each month you make a fixed payment, but the split changes over time. Early in the loan, most of your payment goes toward interest and only a small portion reduces the balance. As the balance shrinks, more of each payment goes to principal. This front-loaded interest is the key insight of an amortization schedule.'
      },
      {
        h: 'Principal vs interest',
        p: 'Principal is the amount you borrowed, and it\u2019s what your payment slowly pays down. Interest is the lender\u2019s charge for the borrowed money. On a 30-year mortgage, you can easily pay more in interest than the original loan amount.'
      },
      {
        h: 'Why it matters for extra payments',
        p: 'Because interest is calculated on your remaining balance, making extra payments toward principal early on saves a disproportionate amount of interest and shortens the loan term. Even one extra payment per year can knock years off a 30-year mortgage.'
      },
      {
        h: 'See your own schedule',
        p: 'Enter your loan amount, rate and term below, then click "Show amortization schedule" to see exactly how each payment splits between principal and interest.'
      }
    ],
    faq: [
      {
        q: 'What is an amortization schedule?',
        a: 'A table showing how each loan payment is divided between principal and interest, and how the remaining balance declines over time.'
      },
      {
        q: 'Why is most of my early payment interest?',
        a: 'Interest is charged on the full remaining balance, which is largest at the start. As the balance drops, the interest portion shrinks and more goes to principal.'
      },
      {
        q: 'Do extra payments shorten the loan?',
        a: 'Yes. Extra payments toward principal reduce the balance faster, saving interest and shortening the term significantly.'
      }
    ]
  },
  {
    id: 'compound-interest-monthly-contributions',
    slug: 'compound-interest-with-monthly-contributions',
    toolId: 'interest-calculator',
    title: 'Compound Interest with Monthly Contributions: Calculator & Formula',
    description:
      'See how regular monthly contributions supercharge compound interest. Free calculator to model your investment or savings growth over time.',
    h1: 'Compound Interest with Monthly Contributions',
    keywords: [
      'compound interest with monthly contributions',
      'monthly investment calculator',
      'compound interest monthly deposit',
      'recurring investment calculator',
      'compound interest with deposits'
    ],
    intro:
      'The most powerful wealth-building strategy most people can use is simple: invest a fixed amount every month and let compound interest work. Here\u2019s the math behind it and a free calculator to project your growth.',
    sections: [
      {
        h: 'Why contributions change everything',
        p: 'At a nominal annual rate of 7% compounded monthly for 30 years, $5,000 grows to about $40,582. Add $200 at each month-end and the projection rises to $284,577. Of that amount, $77,000 is principal and deposits, and about $207,577 is growth before fees and taxes.'
      },
      {
        h: 'The formula',
        p: 'For a starting principal P, monthly contribution C, monthly rate r and n monthly periods, the future value is: FV = P(1+r)^n + C × [(1+r)^n − 1] / r. The first term grows your initial amount; the second term captures the annuity effect of your recurring contributions.'
      },
      {
        h: 'Consistency beats timing',
        p: 'The single biggest factor is the habit of contributing regularly, not trying to time the market. Because growth compounds exponentially, your earliest contributions do the heaviest lifting — which is why starting early matters more than contributing a lot.'
      },
      {
        h: 'Project your growth',
        p: 'Use the calculator below to enter your starting amount, expected annual return, time horizon and monthly contribution to see your projected future value and how much of it is interest.'
      }
    ],
    faq: [
      {
        q: 'How do I calculate compound interest with monthly contributions?',
        a: 'Use FV = P(1+r)^n + C × [(1+r)^n − 1] / r, or simply enter your numbers into the calculator above.'
      },
      {
        q: 'What is a realistic long-term return rate?',
        a: 'Try several rates, including zero. A steady rate is a modeling assumption. Actual returns can vary, and losses are possible.'
      },
      {
        q: 'Is it better to invest monthly or annually?',
        a: 'Investing monthly (dollar cost averaging) smooths out market timing and captures more compounding periods, which is why it\u2019s the recommended approach.'
      }
    ]
  },
  {
    id: 'retirement-savings-calculator',
    slug: 'how-much-should-i-save-for-retirement',
    toolId: 'interest-calculator',
    title: 'How Much Should I Save for Retirement? Calculator & Rules',
    description:
      'Use the 4% rule, retirement savings targets and a free compound growth calculator to work out how much you should save for retirement.',
    h1: 'How Much Should I Save for Retirement?',
    keywords: [
      'how much should i save for retirement',
      'retirement savings calculator',
      'retirement savings by age',
      '4 percent rule retirement',
      'how much to retire comfortably'
    ],
    intro:
      'Figuring out how much to save for retirement confuses most people. The good news: a few simple rules of thumb give you a solid starting point, and a compound calculator shows you exactly what your savings will become.',
    sections: [
      {
        h: 'The 4% rule',
        p: 'A 4% starting withdrawal makes a $50,000 first-year withdrawal equivalent to a $1.25 million portfolio. This is a planning example. Longevity, inflation and the timing of losses can change how long the balance lasts.'
      },
      {
        h: 'Savings milestones by age',
        p: 'A common benchmark is to have saved roughly 1× your annual salary by age 30, 3× by 40, 6× by 50, and 8× by 60. These are rough targets, not hard rules, but they give you a sense of whether you\u2019re on track.'
      },
      {
        h: 'Why starting early wins',
        p: 'Because of compound growth, someone who starts saving $300 a month at age 25 can end up with more than someone who starts saving $600 a month at age 40, assuming the same return. Time is the most powerful variable in retirement math.'
      },
      {
        h: 'Project your nest egg',
        p: 'Enter your current savings, monthly contribution, expected return and years until retirement below to see how much you could accumulate.'
      }
    ],
    faq: [
      {
        q: 'What is the 4% rule for retirement?',
        a: 'It suggests withdrawing about 4% of your portfolio in year one, adjusted for inflation, to fund roughly 30 years of retirement.'
      },
      {
        q: 'How much should I have saved by age 40?',
        a: 'A common benchmark is about 3× your annual salary, though the exact number depends on your income and goals.'
      },
      {
        q: 'How do I calculate my retirement savings growth?',
        a: 'Enter your current savings, monthly contribution, expected return and time horizon into the calculator above.'
      }
    ]
  },
  {
    id: 'dollar-cost-averaging',
    slug: 'what-is-dollar-cost-averaging',
    toolId: 'interest-calculator',
    title: 'What Is Dollar Cost Averaging? Strategy Explained + Calculator',
    description:
      'Understand dollar cost averaging (DCA), why regular investing beats timing the market, and model your growth with a free compound calculator.',
    h1: 'What Is Dollar Cost Averaging?',
    keywords: [
      'what is dollar cost averaging',
      'dollar cost averaging explained',
      'dca investing strategy',
      'investing regularly vs lump sum',
      'dollar cost averaging calculator'
    ],
    intro:
      'Dollar cost averaging (DCA) simply means investing a fixed dollar amount at regular intervals, regardless of what the market is doing. It\u2019s the strategy behind every 401(k) contribution — and one of the easiest ways to build wealth consistently.',
    sections: [
      {
        h: 'How DCA works',
        p: 'By investing the same amount each month, you automatically buy more shares when prices are low and fewer when prices are high. This smooths out your average purchase price and removes the need to predict market tops and bottoms — something even professionals consistently fail at.'
      },
      {
        h: 'DCA vs lump sum',
        p: 'Research shows that, on average, investing a lump sum all at once slightly outperforms DCA because markets tend to go up over time. But DCA offers a key advantage: it lowers the emotional risk of investing a large sum right before a downturn, which keeps many people invested where they might otherwise panic.'
      },
      {
        h: 'Why it compounds so well',
        p: 'The magic of DCA is that it combines steady investing with compound interest. Consistent contributions over decades, reinvested, transform modest monthly amounts into substantial wealth — with a large share of the final total coming from growth rather than your own deposits.'
      },
      {
        h: 'Model your own DCA plan',
        p: 'Use the calculator below with a monthly contribution and long time horizon to see how a consistent investing habit compounds over time.'
      }
    ],
    faq: [
      {
        q: 'What is dollar cost averaging?',
        a: 'Investing a fixed amount at regular intervals regardless of market price, which averages out your purchase cost over time.'
      },
      {
        q: 'Is dollar cost averaging better than lump sum?',
        a: 'Lump sum slightly outperforms on average, but DCA lowers the emotional risk of mistiming the market, making it easier to stay invested.'
      },
      {
        q: 'How often should I dollar cost average?',
        a: 'Monthly is the most common cadence and lines up naturally with paychecks. Consistency matters more than frequency.'
      }
    ]
  },
  {
    id: 'mortgage-refinance',
    slug: 'is-refinancing-my-mortgage-worth-it',
    toolId: 'loan-calculator',
    title: 'Is Refinancing My Mortgage Worth It? Break-Even & Calculator',
    description:
      'Learn when refinancing a mortgage saves money, how to calculate the break-even point, and use a free calculator to compare your new payment.',
    h1: 'Is Refinancing My Mortgage Worth It?',
    keywords: [
      'is refinancing my mortgage worth it',
      'should i refinance my mortgage',
      'mortgage refinance calculator',
      'refinance break even point',
      'refinance closing costs vs savings'
    ],
    intro:
      'A smaller monthly payment can leave you owing more when you sell. Compare the cost of keeping your current mortgage with the cost of replacing it over the same number of months.',
    sections: [
      {
        h: 'Start with the same balance',
        p: 'Compare two fixed-rate quotes using the balance you owe today. Use the months remaining on the old loan, not its original term. A new 30-year term spreads repayment over more months if you have 25 years left.'
      },
      {
        h: 'When do lower payments cover cash fees?',
        p: 'For a quick cash-flow check, divide fees paid upfront by the monthly payment reduction and round up to a whole payment. This check ignores differences in unpaid principal. It cannot tell you which loan costs less at sale.'
      },
      {
        h: 'A $250,000 example',
        p: 'With 25 years left at 7%, monthly principal and interest are $1,766.95. At 6% over the same 25 years, the payment is $1,610.75. The $156.20 reduction covers $5,000 of upfront costs during month 33. After five years, accumulated interest plus fees is about $7,447 lower.'
      },
      {
        h: 'Try extending the term',
        p: 'Change the new term from 300 to 360 months. At 6%, the payment falls to $1,498.88, but total interest plus fees rises by about $14,511 compared with keeping the original loan to maturity. The five-year comparison and the full-term comparison answer different questions.'
      }
    ],
    faq: [
      {
        q: 'When should I refinance my mortgage?',
        a: 'Check how long you expect to keep the loan and compare interest and fees over that period. A rate change alone cannot determine whether you save money.'
      },
      {
        q: 'How do I calculate the refinance break-even point?',
        a: 'For a cash-flow estimate, divide upfront cash fees by positive monthly payment savings. Round up to a full payment and check that both loans still have payments due that long.'
      },
      {
        q: 'Which costs should I enter?',
        a: 'Use the net cash fees from your quote, including applicable points and lender fees after credits. Exclude escrow deposits. This example does not model costs added to the new loan balance.'
      }
    ]
  },
  {
    id: 'pay-off-mortgage-early',
    slug: 'should-i-pay-off-my-mortgage-early',
    toolId: 'loan-calculator',
    title: 'Should I Pay Off My Mortgage Early? Extra Payment Calculator',
    description:
      'See how extra mortgage payments shorten your loan and save interest, and decide if paying off early makes sense for you.',
    h1: 'Should I Pay Off My Mortgage Early?',
    keywords: [
      'should i pay off my mortgage early',
      'pay off mortgage faster',
      'extra mortgage payment calculator',
      'biweekly mortgage payments',
      'paying mortgage early pros and cons'
    ],
    intro:
      'Estimate how much sooner you could finish a fixed-rate mortgage by adding a set amount to principal each month. Compare the interest saved with the cash you would give up today.',
    sections: [
      {
        h: 'How extra payments save money',
        p: 'Each monthly interest charge depends on the unpaid principal. If the servicer credits an extra payment to principal now, less interest accrues next month. A zero-interest loan can finish sooner without any interest savings.'
      },
      {
        h: 'Common strategies',
        p: 'For an example, divide one regular monthly principal-and-interest payment by 12 and enter the result as monthly extra principal. Paying that amount every month differs from making one lump sum at year-end.'
      },
      {
        h: 'The tradeoff',
        p: 'Consider whether you need the cash for emergencies, other obligations or higher-rate debt. Check how your servicer applies additional payments and whether your contract includes a prepayment penalty.'
      },
      {
        h: 'Model the savings',
        p: 'Enter the balance, rate and remaining months. Set extra principal to zero for a baseline, then compare a recurring $100 or $200 addition. The calculation stops as soon as the balance reaches zero.'
      }
    ],
    faq: [
      {
        q: 'How can I pay off my mortgage early?', 
        a: 'Ask your servicer how to make additional principal payments while keeping your scheduled payments current.'
      },
      {
        q: 'Do extra payments go toward principal?',
        a: 'You should specify that any extra payment is applied to principal. Otherwise it may be held toward future payments instead.'
      },
      {
        q: 'Is paying off a mortgage early always better?',
        a: 'Not necessarily. If your rate is low, investing the extra money may yield more than the interest you\u2019d save.'
      }
    ]
  },
  {
    id: 'federal-income-tax-estimate',
    slug: 'how-to-estimate-federal-income-tax',
    toolId: 'tax-estimator',
    title: 'How to Estimate Federal Income Tax: Brackets & Calculator',
    description:
      'Learn how US federal income tax brackets work, including the standard deduction, and estimate your tax with a free calculator.',
    h1: 'How to Estimate Your Federal Income Tax',
    keywords: [
      'how to estimate federal income tax',
      'federal income tax brackets',
      'calculate my tax liability',
      'standard deduction 2026',
      'income tax calculator'
    ],
    intro:
      'Estimating your federal income tax doesn\u2019t require an accountant. Understanding tax brackets and the standard deduction gets you a solid estimate in minutes. Here\u2019s how it works.',
    sections: [
      {
        h: 'Marginal vs effective rate',
        p: 'US federal ordinary income tax is progressive. Each bracket applies to a slice of taxable income. The marginal rate applies to the next dollar, while an effective rate divides estimated tax by income.'
      },
      {
        h: 'The standard deduction',
        p: 'For tax year 2026, the base standard deduction is $16,100 for single filers and $32,200 for married couples filing jointly. This example assumes eligibility for that deduction and ignores additional deductions and credits.'
      },
      {
        h: 'How brackets stack',
        p: 'For a single filer with $75,000 of ordinary income in 2026, subtract $16,100 to get $58,900. Applying 10% to $12,400, 12% to $38,000 and 22% to $8,500 gives an estimated $7,670 before credits. Filing tables may differ slightly.'
      },
      {
        h: 'Estimate your own tax',
        p: 'Switch the tool below to "Income tax estimate" mode, enter your annual income and filing status to see your estimated federal tax, taxable income and effective rate.'
      }
    ],
    faq: [
      {
        q: 'How is federal income tax calculated?',
        a: 'Subtract the standard deduction from your income, then apply the progressive tax brackets to the remaining taxable income.'
      },
      {
        q: 'What is the difference between marginal and effective tax rate?',
        a: 'The marginal rate is the rate on the next taxable dollar. Here the effective rate equals estimated tax divided by income before the standard deduction.'
      },
      {
        q: 'What is the standard deduction for 2026?',
        a: 'The 2026 base amounts are $16,100 for single filers and $32,200 for married couples filing jointly.'
      }
    ]
  },
  {
    id: 'invoice-tax-calculation',
    slug: 'how-to-calculate-tax-on-invoice',
    toolId: 'invoice-generator',
    title: 'How to Calculate Tax on an Invoice: Guide & Free Generator',
    description:
      'Learn how to correctly calculate and show sales tax on an invoice, with a free invoice generator that computes tax automatically.',
    h1: 'How to Calculate Tax on an Invoice',
    keywords: [
      'how to calculate tax on invoice',
      'invoice tax calculator',
      'sales tax on invoice',
      'add tax to invoice',
      'freelance invoice with tax'
    ],
    intro:
      'Adding tax correctly to an invoice is essential for freelancers and small businesses to stay compliant and get paid accurately. Here\u2019s how to do it right, plus a free generator that handles the math for you.',
    sections: [
      {
        h: 'The right order',
        p: 'Always calculate tax on the subtotal of your line items, not on each item separately in a way that rounds incorrectly. Sum all line items to get the subtotal, multiply by the tax rate, then add it to get the total. This keeps the math clean and matches what a client can verify.'
      },
      {
        h: 'When to charge tax',
        p: 'Whether you charge sales tax depends on what you sell and where. In the US, physical goods are generally taxable while many digital services and B2B transactions may be exempt or handled differently. Always confirm your state\u2019s rules for your specific product or service.'
      },
      {
        h: 'Making it clear on the invoice',
        p: 'A compliant invoice should itemize the subtotal, the tax rate and amount, and the grand total separately. This transparency helps clients understand the charge and makes your records audit-ready.'
      },
      {
        h: 'Generate a tax-inclusive invoice',
        p: 'Use the generator below to fill in your line items and tax rate, and download a professional PDF invoice with the tax calculated automatically.'
      }
    ],
    faq: [
      {
        q: 'How do I add tax to an invoice?',
        a: 'Sum your line items to get the subtotal, multiply by the tax rate, then add the tax to the subtotal for the total.'
      },
      {
        q: 'Should I list tax separately on an invoice?',
        a: 'Yes. List the subtotal, tax rate and amount, and grand total separately for clarity and compliance.'
      },
      {
        q: 'Do I always charge sales tax?',
        a: 'Not always — it depends on your product or service and your location\u2019s rules. Check your state\u2019s requirements.'
      }
    ]
  },
  {
    id: 'ira-vs-401k',
    slug: 'ira-vs-401k',
    toolId: 'interest-calculator',
    title: 'IRA vs 401(k): Which Should You Choose? + Growth Calculator',
    description:
      'Understand the differences between a traditional/Roth IRA and a 401(k), and use a free calculator to project your retirement savings growth.',
    h1: 'IRA vs 401(k): Which Is Right for You?',
    keywords: [
      'ira vs 401k',
      'roth ira vs 401k',
      'retirement account comparison',
      '401k vs traditional ira',
      'which retirement account first'
    ],
    intro:
      'Choosing between an IRA and a 401(k) — or using both — is one of the most common retirement questions. The right answer depends on your employer\u2019s match, your income, and your goals. Here\u2019s a clear breakdown.',
    sections: [
      {
        h: 'The priority order',
        p: 'Compare the match formula, vesting period, fees and available investments. A plan matching 50% of the first $2,000 of eligible contributions adds $1,000 if all conditions are met. A different plan can pay a different amount.'
      },
      {
        h: 'The key differences',
        p: 'For 2026 the base employee deferral limit for a typical 401(k) is $24,500. The combined base contribution limit for traditional and Roth IRAs is $7,500, subject to compensation and eligibility rules.'
      },
      {
        h: 'Traditional vs Roth',
        p: 'Deductible traditional contributions can reduce current taxable income. Roth contributions use after-tax money, and qualified withdrawals are tax-free. Eligibility and deductibility depend on individual circumstances.'
      },
      {
        h: 'Project your growth',
        p: 'Use the calculator below to model your monthly contributions and expected return over your career to see how your retirement balance could compound.'
      }
    ],
    faq: [
      {
        q: 'Should I max out my 401(k) or IRA first?',
        a: 'Check your plan match, vesting schedule, fees, tax treatment and liquidity needs before deciding how to divide contributions.'
      },
      {
        q: 'What is the difference between a Roth and traditional account?',
        a: 'Traditional contributions may be deductible. Roth contributions use after-tax money and qualified withdrawals are tax-free.'
      },
      {
        q: 'What are the 2026 contribution limits?',
        a: 'In 2026 the base amounts are $24,500 in employee deferrals for a typical 401(k) and $7,500 across traditional and Roth IRAs combined. Catch-up limits and eligibility vary.'
      }
    ]
  },
  {
    id: 'emergency-fund',
    slug: 'how-much-emergency-fund-do-i-need',
    toolId: 'interest-calculator',
    title: 'How Much Emergency Fund Do You Need? Rules & Calculator',
    description:
      'Learn the 3–6 month rule for emergency funds, how to size yours based on expenses, and use a calculator to see your savings grow.',
    h1: 'How Much Emergency Fund Do You Need?',
    keywords: [
      'how much emergency fund do i need',
      'emergency fund calculator',
      '3 to 6 months expenses',
      'how much to save for emergencies',
      'emergency savings rule'
    ],
    intro:
      'An emergency fund is your financial safety net — cash you can tap when something goes wrong without going into debt. The classic question is how much to keep. Here\u2019s how to size it correctly.',
    sections: [
      {
        h: 'The 3–6 month rule',
        p: 'The standard guideline is to keep 3 to 6 months of essential living expenses in a liquid, accessible account. Three months is the minimum for someone with a stable job; six months or more is prudent if your income is variable, you\u2019re self-employed, or you have dependents.'
      },
      {
        h: 'What counts as "expenses"',
        p: 'Use essential expenses only — housing, food, utilities, transportation, insurance and minimum debt payments. This is the number you\u2019d need to keep life running if income stopped, not your full lifestyle budget.'
      },
      {
        h: 'Where to keep it',
        p: 'An emergency fund should be liquid and safe, not invested in stocks. A high-yield savings account or money market fund is ideal — accessible within a day or two, decent interest, and no risk of losing principal right when you need it.'
      },
      {
        h: 'Build it up',
        p: 'Use the calculator below to model how regular monthly savings into a high-yield account can grow through compound interest as you build your fund.'
      }
    ],
    faq: [
      {
        q: 'How many months of expenses should I save?',
        a: '3–6 months of essential expenses is the standard guideline, with more if your income is variable.'
      },
      {
        q: 'Where should I keep my emergency fund?',
        a: 'In a liquid, safe account like a high-yield savings account or money market fund — not the stock market.'
      },
      {
        q: 'What counts as essential expenses?',
        a: 'Housing, food, utilities, transportation, insurance, and minimum debt payments.'
      }
    ]
  },
  {
    id: 'healthy-weight-range',
    slug: 'what-is-a-healthy-weight-for-my-height',
    toolId: 'bmi-calculator',
    title: "What Is a Healthy Weight for My Height? BMI Chart & Calculator",
    description:
      'Find your healthy weight range based on height and BMI, and calculate your own BMI instantly with a free metric and imperial tool.',
    h1: 'What Is a Healthy Weight for My Height?',
    keywords: [
      'what is a healthy weight for my height',
      'healthy weight chart',
      'ideal weight range',
      'healthy weight calculator',
      'weight for height chart'
    ],
    intro:
      'A "healthy" weight isn\u2019t a single number — it\u2019s a range that depends on your height and body composition. Body Mass Index (BMI) is the most common way to find that range. Here\u2019s how to use it.',
    sections: [
      {
        h: 'How the healthy range is defined',
        p: 'A healthy BMI is between 18.5 and 24.9. You can work out the healthy weight range for any height by inverting the BMI formula. For example, at 5\u20199" (175 cm), the healthy range is roughly 125–169 lb (57–77 kg). Below 18.5 is underweight; 25 and above is overweight.'
      },
      {
        h: 'Why it\u2019s a range, not a target',
        p: 'The healthy range spans about 45 pounds for most heights because healthy bodies come in very different compositions. Muscle, bone density and frame size all matter — which is why two people of the same height can both be healthy at different weights.'
      },
      {
        h: 'The limitations of BMI',
        p: 'BMI does not distinguish muscle from fat, so very muscular people can register as "overweight" despite being lean and fit. It also ignores where fat is distributed. Use it alongside waist circumference and how you feel, and consult a professional for medical guidance.'
      },
      {
        h: 'Find your range',
        p: 'Enter your height and weight below in metric or imperial units to see your BMI and which category you fall into.'
      }
    ],
    faq: [
      {
        q: 'How do I find my healthy weight range?',
        a: 'A healthy weight corresponds to a BMI between 18.5 and 24.9 for your height. Use the calculator above to find yours.'
      },
      {
        q: 'Is BMI the best measure of healthy weight?',
        a: 'It\u2019s a useful screening tool but not perfect — it doesn\u2019t distinguish muscle from fat. Combine it with other measures.'
      },
      {
        q: 'Does height determine your ideal weight?',
        a: 'Height is the main factor in the healthy range, but body composition and frame size also play a role.'
      }
    ]
  },
  {
    id: 'price-for-target-margin',
    slug: 'how-to-price-a-product-for-a-target-margin',
    toolId: 'profit-calculator',
    title: 'How to Price a Product for a Target Margin After Fees',
    h1: 'What Price Gives You a 30% Margin After Fees?',
    description: 'Work backward from a target margin to a selling price. Include a fixed fee and a percentage fee, then test a coupon against your target.',
    keywords: ['selling price from target margin','pricing after fees'],
    intro: 'An item costs $24 to make and $4 to pack. A hypothetical platform charges $0.50 per order plus 5% of the selling price. How much should you charge to keep 30 cents of each dollar after these costs?',
    sections: [
      { h: 'Separate dollar costs from percentage fees', p: 'The dollar costs total $28.50. From each dollar of revenue, reserve 30 cents for the target profit and 5 cents for the platform. That leaves 65 cents to cover the $28.50. The fee in this example applies only to the selling price.' },
      { h: 'Divide by the share left for costs', p: 'Price = fixed dollar costs per sale ÷ (1 − fee rate − target margin). Here, $28.50 ÷ 0.65 = $43.84615… . Round up to $43.85. Adding 30% to $28.50 would give $37.05, which uses cost as the base and leaves out the percentage fee.' },
      { h: 'Check the price in the calculator', p: 'Enter 24 for cost, 43.85 for revenue and 6.69 for additional costs. That last figure includes $4 packing, $0.50 and the 5% fee rounded to $2.19. The result shows $13.16 of profit and a 30.01% margin after the listed costs. Deduct any other expenses before treating this as business net income.' },
      { h: 'Test a $5 coupon', p: 'At $38.85, recalculate the percentage fee as $1.94. Change additional costs to $6.44. You keep $8.41, or 21.65% of the sale. The coupon costs you $4.75 in profit because the fee also drops by $0.25.' }
    ],
    faq: [
      { q: 'What if the fee rate and target margin add up to 100%?', a: 'Nothing remains to cover positive dollar costs. No finite selling price meets that target under this fee model.' },
      { q: 'How do I handle a fixed monthly expense?', a: 'For a planning estimate, divide it by expected orders. A $60 monthly subscription adds $2 per order at 30 orders, but $3 at 20 orders. Run both scenarios.' }
    ]
  },
  {
    id: 'stacked-discounts',
    slug: 'how-to-calculate-stacked-discounts',
    toolId: 'discount-calculator',
    title: 'Stacked Discounts Calculator Guide | 20% Off Then 10% Off',
    h1: 'How Much Is 20% Off Followed by Another 10% Off?',
    description: 'Check two successive discounts, recover the effective percentage from the receipt and compare a fixed coupon applied before or after a percentage discount.',
    keywords: ['stacked discounts','successive percentage discounts'],
    intro: 'A supplier offers 20% off an $80 order and a second 10% discount at checkout. The invoice shows $57.60 before tax. Here is how to check that total and compare it with a single 30% offer.',
    sections: [
      { h: 'Run the discounts in two passes', p: 'Select Percent off and enter 80 and 20. The first discount saves $16 and leaves $64. Replace the original price with 64 and enter 10. The second discount saves $6.40, leaving $57.60.' },
      { h: 'Check the effective discount in one pass', p: 'Set Original price to 80, choose Known sale price and enter 57.60. The calculator shows $22.40 saved, or 28%. A single 30% discount would leave $56, saving an additional $1.60.' },
      { h: 'Compare offers without a starting price', p: 'Multiply the fractions you still pay. For 20% off and 10% off, that is 0.80 × 0.90 = 0.72. Subtract from one to get 0.28. A third 5% discount would leave 0.72 × 0.95 = 0.684, or 31.6% off overall.' },
      { h: 'When the coupon order matters', p: 'Take $10 off $80 first and then apply 20% to $70. You pay $56. Reverse the order and you pay $64 minus $10, or $54. Check the offer terms for exclusions and minimum spending requirements before comparing the totals.' }
    ],
    faq: [
      { q: 'Does the order of two percentage discounts matter?', a: 'If both apply to the same items and there is no intermediate rounding or cap, the order makes no difference. Fixed-dollar coupons can change the outcome.' },
      { q: 'Why does my receipt differ by a cent?', a: 'A merchant may round each line or each discount separately. Compare the same eligible items before tax and shipping, then check the rounding at each step.' }
    ]
  },
  {
    id: 'sales-growth',
    slug: 'how-to-calculate-month-over-month-sales-growth',
    toolId: 'percentage-calculator',
    title: 'Month-over-Month Sales Growth Formula and Calculator',
    h1: 'How to Calculate Month-over-Month Sales Growth',
    description: 'Calculate a sales increase or decline, handle zero starting revenue and compare daily averages when two months have different lengths.',
    keywords: ['month over month sales growth','percentage change in revenue'],
    intro: 'Sales rose from $12,000 in a 30-day month to $13,020 in a 31-day month. Total sales increased by 8.5%, but the daily average rose by 5%. Both figures are useful for different decisions.',
    sections: [
      { h: 'Use the earlier month as the base', p: 'Subtract the earlier sales from the later sales, divide by the earlier sales and multiply by 100. Here the difference is $1,020. Divide by $12,000 to get 0.085, or 8.5%. Use the same currency and treatment of refunds in both periods.' },
      { h: 'Check both directions', p: 'In the second part of the calculator, enter 12000 as Value A and 13020 as Value B. Read the Change row. Swap the numbers to see a 7.83% decline. The dollar change is the same size, but the decline uses a larger starting amount.' },
      { h: 'Allow for an extra trading day', p: 'The first month averaged $12,000 ÷ 30 = $400 a day. The second averaged $13,020 ÷ 31 = $420. Enter 400 and 420 to verify the 5% daily increase. For a shop closed on weekends, use actual trading days in each month.' },
      { h: 'Separate a rate change from a sales change', p: 'If the share of visitors who buy rises from 2% to 3%, the gain is one percentage point. Enter 2 and 3 in the Change row to see a relative increase of 50%. To explain revenue growth, also compare visitor count and average order value.' }
    ],
    faq: [
      { q: 'What if the earlier month had zero sales?', a: 'You cannot divide by zero to calculate a growth rate. Report the dollar increase and label it as the first month with sales.' },
      { q: 'Can I compare this month so far with last month?', a: 'Use matching periods, such as the first 14 days of each month. Note differences in operating days, promotions and holidays.' }
    ]
  }
]

export function getGuideBySlug(slug) {
  return guides.find((g) => g.slug === slug)
}
