// 工具目录 —— 程序化 SEO 的核心数据源。
// 每个工具一个条目，字段驱动页面 title/description/h1/FAQ/keywords。
export const tools = [
  {
    id: 'loan-calculator',
    name: 'Loan Calculator',
    path: '/loan-calculator',
    icon: '🏦',
    category: 'Finance',
    color: '#2563eb',
    headline: 'Loan Payment Calculator',
    title: 'Loan Calculator — Free Monthly Payment Calculator',
    description:
      'Calculate your monthly loan payment, total interest and payoff schedule for mortgages, auto loans and personal loans. Free, instant, no signup.',
    keywords: [
      'loan calculator',
      'monthly payment calculator',
      'mortgage calculator',
      'auto loan calculator',
      'loan payment calculator',
      'car loan payment calculator',
      'amortization calculator'
    ],
    faq: [
      {
        q: 'How do I calculate my monthly loan payment?',
        a: 'Enter the loan amount, annual interest rate and loan term in months or years. This calculator uses the standard amortization formula to show your exact monthly payment, total interest paid and total repayment amount.'
      },
      {
        q: 'What is the difference between principal and interest?',
        a: 'Principal is the original amount you borrowed. Interest is the cost the lender charges for borrowing. Each monthly payment is split between the two, with more going to interest early on.'
      },
      {
        q: 'Does this calculator send my data anywhere?',
        a: 'No. Everything runs 100% in your browser. Your loan details never leave your device.'
      }
    ]
  },
  {
    id: 'interest-calculator',
    name: 'Interest Calculator',
    path: '/interest-calculator',
    icon: '📈',
    category: 'Finance',
    color: '#16a34a',
    headline: 'Simple & Compound Interest Calculator',
    title: 'Interest Calculator — Simple & Compound Interest',
    description:
      'Calculate simple and compound interest on savings and investments. See how your money grows over time with daily, monthly or yearly compounding.',
    keywords: [
      'interest calculator',
      'compound interest calculator',
      'simple interest calculator',
      'savings interest calculator',
      'investment growth calculator',
      'APY calculator'
    ],
    faq: [
      {
        q: 'What is compound interest?',
        a: 'Compound interest is interest earned on both your original principal and the interest already accumulated. The more frequently interest compounds, the faster your money grows.'
      },
      {
        q: 'How often should I compound my savings?',
        a: 'Most savings accounts compound daily or monthly. Use the compounding frequency that matches your account — daily compounding grows money slightly faster than monthly.'
      },
      {
        q: 'Is my data private?',
        a: 'Yes. All calculations happen locally in your browser. Nothing is uploaded or stored.'
      }
    ]
  },
  {
    id: 'profit-calculator',
    name: 'Profit Calculator',
    path: '/profit-calculator',
    icon: '💰',
    category: 'Finance',
    color: '#0891b2',
    headline: 'Profit Margin Calculator',
    title: 'Profit Margin Calculator — Gross & Net Profit',
    description:
      'Calculate gross profit, markup and profit margin for products and services. Ideal for ecommerce sellers, resellers and small business owners.',
    keywords: [
      'profit margin calculator',
      'profit calculator',
      'markup calculator',
      'gross profit calculator',
      'net profit calculator',
      'ecommerce profit calculator'
    ],
    faq: [
      {
        q: 'How do I calculate profit margin?',
        a: 'Profit margin = (Revenue - Cost) ÷ Revenue × 100. Enter your sell price and cost price and this calculator instantly shows gross profit, markup and margin percentage.'
      },
      {
        q: 'What is a good profit margin for ecommerce?',
        a: 'Use your actual costs and sales volume. A margin that covers overhead at 500 orders a month may leave a loss at 100. Include fees and shipping only once.'
      },
      {
        q: 'Do I need an account to use this?',
        a: 'No account or signup needed. It is free and works entirely in your browser.'
      }
    ]
  },
  {
    id: 'date-calculator',
    name: 'Date Calculator',
    path: '/date-calculator',
    icon: '📅',
    category: 'Date & Time',
    color: '#d97706',
    headline: 'Date Difference & Add Days Calculator',
    title: 'Date Calculator — Days Between Dates & Add Days',
    description:
      'Find the number of days between two dates, or add/subtract days, weeks, months and years to any date. Free instant date math tool.',
    keywords: [
      'date calculator',
      'days between dates',
      'days between two dates',
      'add days to date',
      'date difference calculator',
      'how many days until'
    ],
    faq: [
      {
        q: 'How do I count days between two dates?',
        a: 'Pick a start date and an end date, and this tool instantly calculates the exact number of days, weeks and months between them.'
      },
      {
        q: 'Can I add business days only?',
        a: 'This version counts calendar days. For business-day math, subtract weekends manually or check back as we add a workdays mode.'
      },
      {
        q: 'Is this tool free?',
        a: 'Yes, completely free. It runs locally in your browser with no signup.'
      }
    ]
  },
  {
    id: 'bmi-calculator',
    name: 'BMI Calculator',
    path: '/bmi-calculator',
    icon: '⚖️',
    category: 'Health',
    color: '#dc2626',
    headline: 'BMI Calculator',
    title: 'BMI Calculator — Body Mass Index with Healthy Range',
    description:
      'Calculate your Body Mass Index (BMI) from your height and weight in metric or imperial units. Learn your healthy weight range instantly.',
    keywords: [
      'bmi calculator',
      'body mass index calculator',
      'bmi calculator for men',
      'bmi calculator for women',
      'healthy weight calculator',
      'ideal weight calculator'
    ],
    faq: [
      {
        q: 'How is BMI calculated?',
        a: 'BMI = weight (kg) ÷ height (m)². In imperial terms, BMI = 703 × weight (lb) ÷ height (in)². This calculator supports both metric and imperial units.'
      },
      {
        q: 'What is a healthy BMI?',
        a: 'For most adults, a BMI between 18.5 and 24.9 is considered healthy. Below 18.5 is underweight, 25–29.9 is overweight and 30+ is obese.'
      },
      {
        q: 'Is your data shared?',
        a: 'No. Your height and weight are processed locally in your browser and never sent anywhere.'
      }
    ]
  },
  {
    id: 'tax-estimator',
    name: 'Sales Tax Calculator',
    path: '/tax-estimator',
    icon: '🧾',
    category: 'Finance',
    color: '#7c3aed',
    headline: 'Sales Tax Calculator',
    title: 'Sales Tax Calculator — Amount Before & After Tax',
    description:
      'Calculate sales tax, total price after tax, or reverse-calculate the pre-tax price. Simple tool for US state and local sales tax rates.',
    keywords: [
      'sales tax calculator',
      'tax calculator',
      'sales tax by state',
      'reverse sales tax calculator',
      'price before tax',
      'how much is tax'
    ],
    faq: [
      {
        q: 'How do I calculate sales tax?',
        a: 'Multiply the item price by the tax rate (e.g. 8.25% = 0.0825) and add it to the price. Enter your price and rate, and this tool does it instantly.'
      },
      {
        q: 'How do I find the price before tax?',
        a: 'Divide the total price by (1 + tax rate). This calculator has a reverse mode that finds the pre-tax amount from a total.'
      },
      {
        q: 'Which sales tax rate should I use?',
        a: 'Use your combined state + local rate. Your receipt or the retailer\u2019s checkout usually shows the exact combined rate applied.'
      }
    ]
  },
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator',
    path: '/qr-code-generator',
    icon: '🔳',
    category: 'Generators',
    color: '#111827',
    headline: 'Free QR Code Generator',
    title: 'Free QR Code Generator — Create & Download PNG',
    description:
      'Generate a QR code from any URL or text and download it as a high-resolution PNG or SVG. Free, unlimited, no watermark, no signup.',
    keywords: [
      'qr code generator',
      'free qr code generator',
      'qr code maker',
      'create qr code',
      'qr code for url',
      'qr code download png'
    ],
    faq: [
      {
        q: 'How do I make a QR code?',
        a: 'Paste your URL or text, click generate, and download the QR code as PNG or SVG. You can also customize the size and error correction level.'
      },
      {
        q: 'Is the QR code generation free?',
        a: 'Yes, unlimited and free with no watermark. QR codes are generated locally in your browser.'
      },
      {
        q: 'What can a QR code contain?',
        a: 'A QR code can encode a URL, plain text, phone number, email or WiFi credentials. This generator supports URL and text out of the box.'
      }
    ]
  },
  {
    id: 'invoice-generator',
    name: 'Invoice Generator',
    path: '/invoice-generator',
    icon: '🧾',
    category: 'Business',
    color: '#059669',
    headline: 'Free Invoice Generator',
    title: 'Free Invoice Generator — Create & Download PDF Invoice',
    description:
      'Create a professional invoice and download it as a PDF. Free invoice generator for freelancers and small businesses, no signup required.',
    keywords: [
      'free invoice generator',
      'invoice generator',
      'invoice maker',
      'create invoice pdf',
      'freelance invoice template',
      'simple invoice template'
    ],
    faq: [
      {
        q: 'How do I create an invoice?',
        a: 'Fill in your business info, client info, line items and tax rate, then download a polished PDF invoice generated locally in your browser.'
      },
      {
        q: 'Is the invoice generator really free?',
        a: 'Yes. Free, unlimited invoices with no watermark and no signup. Your data stays on your device.'
      },
      {
        q: 'Can I add my logo or notes?',
        a: 'This version includes business details, line items, tax and a notes field. Custom branding is planned for future updates.'
      }
    ]
  },
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    path: '/percentage-calculator',
    icon: '💯',
    category: 'Math',
    color: '#4f46e5',
    headline: 'Percentage Calculator',
    title: 'Percentage Calculator — % of a Number, Increase & Decrease',
    description:
      'Calculate percentages instantly: X% of a number, percentage increase/decrease, and what percent one number is of another.',
    keywords: [
      'percentage calculator',
      'percent calculator',
      'percentage increase calculator',
      'percentage decrease calculator',
      'what percent of',
      'percent of a number'
    ],
    faq: [
      {
        q: 'How do I calculate a percentage of a number?',
        a: 'Multiply the number by the percentage divided by 100. Example: 20% of 150 = 150 × 0.20 = 30.'
      },
      {
        q: 'How do I calculate percentage increase?',
        a: 'Percentage increase = (New - Old) ÷ Old × 100. Enter your old and new values and this tool computes it instantly.'
      },
      {
        q: 'Is this calculator free?',
        a: 'Yes, free and works entirely in your browser with no signup.'
      }
    ]
  },
  {
    id: 'discount-calculator',
    name: 'Discount Calculator',
    path: '/discount-calculator',
    icon: '🏷️',
    category: 'Finance',
    color: '#0284c7',
    headline: 'Discount Calculator',
    title: 'Discount Calculator — Sale Price & Savings',
    description:
      'Calculate the final price after a discount, the discount amount and percentage. Perfect for shopping and sale price math.',
    keywords: [
      'discount calculator',
      'percent off calculator',
      'sale price calculator',
      'discount percentage calculator',
      'how much will i save',
      'final price calculator'
    ],
    faq: [
      {
        q: 'How do I calculate a discount?',
        a: 'Subtract the discount (percent or fixed amount) from the original price. This tool shows the discount amount, final price and money saved.'
      },
      {
        q: 'How do I find the discount percentage?',
        a: 'Discount % = (Original - Sale) ÷ Original × 100. Enter both prices and it computes the percent off automatically.'
      },
      {
        q: 'Is the tool free?',
        a: 'Yes, free and runs 100% in your browser.'
      }
    ]
  }
]

export const categories = [...new Set(tools.map((t) => t.category))]

export function getToolById(id) {
  return tools.find((t) => t.id === id)
}

export const SITE = {
  name: 'UToolkit',
  domain: 'https://aomesh.com',
  tagline: 'Free online calculators and tools — 100% client-side, private, no signup.'
}
