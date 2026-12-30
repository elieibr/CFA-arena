export interface Question {
  id: string;
  topic_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  correct_answer: 'A' | 'B' | 'C';
  explanation: string;
  difficulty: 1 | 2 | 3;
}

export const fixedIncomePracticeQuestions: Question[] = [
  {
    id: 'fi-p-001',
    topic_id: 'fixed-income',
    question_text: 'A 5-year bond with a face value of $100 pays an annual coupon of 5%. The yield to maturity is 6%. The price of the bond is closest to:',
    option_a: '$95.79',
    option_b: '$100.00',
    option_c: '$104.45',
    correct_answer: 'A',
    explanation: 'Price = 5 / 1.06 + 5 / 1.06^2 + 5 / 1.06^3 + 5 / 1.06^4 + 105 / 1.06^5 = $95.79. The coupon is below the yield, so the bond sells at a discount to par. The last option is the price at a 4% yield.',
    difficulty: 1
  },
  {
    id: 'fi-p-002',
    topic_id: 'fixed-income',
    question_text: 'Which statement about the relationship between bond prices and yields is most accurate?',
    option_a: 'Bond prices and market yields move in the same direction',
    option_b: 'Bond prices and market yields move in opposite directions',
    option_c: 'Bond prices are unaffected by changes in market yields',
    correct_answer: 'B',
    explanation: 'A bond\'s price is the present value of its fixed cash flows. A higher discount rate (yield) means a lower present value, so price and yield are inversely related.',
    difficulty: 1
  },
  {
    id: 'fi-p-003',
    topic_id: 'fixed-income',
    question_text: 'A bond has a coupon rate of 7% and a yield to maturity of 5%. The bond most likely trades:',
    option_a: 'At a discount to par',
    option_b: 'At par',
    option_c: 'At a premium to par',
    correct_answer: 'C',
    explanation: 'When the coupon rate exceeds the required yield, the bond pays more than the market demands and trades above par (a premium). The price will converge to par as maturity approaches.',
    difficulty: 1
  },
  {
    id: 'fi-p-004',
    topic_id: 'fixed-income',
    question_text: 'A bond with a 6% annual coupon and a face value of $100 trades at a price of $95. Its current yield is closest to:',
    option_a: '6.32%',
    option_b: '6.00%',
    option_c: '5.70%',
    correct_answer: 'A',
    explanation: 'Current yield = annual coupon / price = $6 / $95 = 6.32%. It ignores the capital gain from the discount to par and the time value of money, so it differs from the yield to maturity.',
    difficulty: 1
  },
  {
    id: 'fi-p-005',
    topic_id: 'fixed-income',
    question_text: 'A 3-year zero-coupon bond has a face value of $1,000 and a yield to maturity of 5% (annual compounding). Its price is closest to:',
    option_a: '$850.00',
    option_b: '$863.84',
    option_c: '$1,157.63',
    correct_answer: 'B',
    explanation: 'Price = $1,000 / 1.05^3 = $863.84. A zero-coupon bond is sold at a discount and pays only the face value at maturity. $1,157.63 is the future value of $1,000 at 5% for 3 years.',
    difficulty: 1
  },
  {
    id: 'fi-p-006',
    topic_id: 'fixed-income',
    question_text: 'A bond has a modified duration of 4.5. Using duration alone, if the yield rises by 50 basis points the price will most likely:',
    option_a: 'Fall by about 4.50%',
    option_b: 'Rise by about 2.25%',
    option_c: 'Fall by about 2.25%',
    correct_answer: 'C',
    explanation: 'Approximate % price change = -modified duration x change in yield = -4.5 x 0.50% = -2.25%. A rise in yields lowers the price.',
    difficulty: 1
  },
  {
    id: 'fi-p-007',
    topic_id: 'fixed-income',
    question_text: 'A bond has a modified duration of 6.0 and a convexity of 50. If the yield rises by 100 basis points, the estimated percentage price change using duration and convexity is closest to:',
    option_a: '-5.75%',
    option_b: '-6.00%',
    option_c: '-6.25%',
    correct_answer: 'A',
    explanation: '% change = -D x dy + 0.5 x C x dy^2 = -6.0 x 0.01 + 0.5 x 50 x 0.0001 = -0.0600 + 0.0025 = -5.75%. Convexity reduces the loss predicted by duration alone for a rise in yield.',
    difficulty: 2
  },
  {
    id: 'fi-p-008',
    topic_id: 'fixed-income',
    question_text: 'Other things being equal, which bond has the highest interest rate risk?',
    option_a: 'A 5-year bond with an 8% coupon',
    option_b: 'A 20-year bond with a 3% coupon',
    option_c: 'A 20-year bond with an 8% coupon',
    correct_answer: 'B',
    explanation: 'Duration increases with longer maturity and decreases with higher coupons (and higher yields). The 20-year, low-coupon bond has the longest duration, so its price is the most sensitive to yields.',
    difficulty: 1
  },
  {
    id: 'fi-p-009',
    topic_id: 'fixed-income',
    question_text: 'A callable bond compared with an otherwise identical non-callable bond most likely has:',
    option_a: 'A lower yield and positive convexity at all yield levels',
    option_b: 'The same yield and the same convexity',
    option_c: 'A higher yield and negative convexity at low yields',
    correct_answer: 'C',
    explanation: 'Investors in a callable bond are short a call option, so they demand a higher yield. When yields fall, the price rises less than for a non-callable bond because the issuer may call it, creating negative convexity.',
    difficulty: 1
  },
  {
    id: 'fi-p-010',
    topic_id: 'fixed-income',
    question_text: 'The value of a putable bond is most likely equal to the value of:',
    option_a: 'A straight bond plus the value of the put option',
    option_b: 'A straight bond minus the value of the put option',
    option_c: 'A straight bond plus the value of a call option',
    correct_answer: 'A',
    explanation: 'The put option gives the investor the right to sell the bond back at a set price, which has value for the bondholder. Putable bond value = straight bond value + put option value.',
    difficulty: 1
  },
  {
    id: 'fi-p-011',
    topic_id: 'fixed-income',
    question_text: 'A floating-rate note with a face value of $1,000 pays a coupon equal to the 6-month reference rate plus a quoted margin of 0.75%, on an annual basis. At the start of the period the annualized reference rate is 3.00%. The annual coupon is:',
    option_a: '$30.00',
    option_b: '$37.50',
    option_c: '$7.50',
    correct_answer: 'B',
    explanation: 'Coupon rate = 3.00% + 0.75% = 3.75% a year. Annual coupon = $1,000 x 3.75% = $37.50 (paid in semiannual installments of $18.75). The rate resets, which keeps the price close to par at reset dates.',
    difficulty: 1
  },
  {
    id: 'fi-p-012',
    topic_id: 'fixed-income',
    question_text: 'A bond with a face value of $1,000 and a 6% annual coupon (30/360 day count) last paid interest 2 months (60 days) ago. The accrued interest is:',
    option_a: '$60.00',
    option_b: '$5.00',
    option_c: '$10.00',
    correct_answer: 'C',
    explanation: 'Accrued interest = face value x coupon rate x days since the last payment / days in year = $1,000 x 6% x 60/360 = $10.00. The full (dirty) price is the flat price plus accrued interest.',
    difficulty: 1
  },
  {
    id: 'fi-p-013',
    topic_id: 'fixed-income',
    question_text: 'A bond is quoted at a flat (clean) price of 98.50 per 100 of face value, and accrued interest is 1.20. The price the buyer pays per 100 of face value is:',
    option_a: '99.70',
    option_b: '98.50',
    option_c: '97.30',
    correct_answer: 'A',
    explanation: 'Full (dirty) price = flat price + accrued interest = 98.50 + 1.20 = 99.70. The buyer compensates the seller for the interest earned since the last coupon date.',
    difficulty: 1
  },
  {
    id: 'fi-p-014',
    topic_id: 'fixed-income',
    question_text: 'A government yield curve is upward sloping. This most likely means that, compared with short-term bonds, long-term government bonds have:',
    option_a: 'Lower yields',
    option_b: 'Higher yields',
    option_c: 'The same yields',
    correct_answer: 'B',
    explanation: 'An upward-sloping (normal) curve shows yields rising with maturity, often reflecting expectations of higher rates and a premium for holding longer-term bonds.',
    difficulty: 1
  },
  {
    id: 'fi-p-015',
    topic_id: 'fixed-income',
    question_text: 'The 1-year spot rate is 3.00% and the 2-year spot rate is 4.00%. The 1-year forward rate, one year from now, is closest to:',
    option_a: '4.00%',
    option_b: '3.50%',
    option_c: '5.01%',
    correct_answer: 'C',
    explanation: '(1 + s2)^2 = (1 + s1)(1 + f): 1.04^2 = 1.03 x (1 + f), so f = 1.0816 / 1.03 - 1 = 5.01%. The forward rate is higher than the 2-year spot rate because the curve is upward sloping.',
    difficulty: 1
  },
  {
    id: 'fi-p-016',
    topic_id: 'fixed-income',
    question_text: 'A 2-year bond with a face value of $100 pays a 5% annual coupon. The 1-year spot rate is 3% and the 2-year spot rate is 4%. The arbitrage-free price is closest to:',
    option_a: '$101.93',
    option_b: '$100.00',
    option_c: '$102.78',
    correct_answer: 'A',
    explanation: 'Price = 5 / 1.03 + 105 / 1.04^2 = $4.85 + $97.08 = $101.93. Each cash flow is discounted at the spot rate for its own maturity. Using one yield for all flows gives a different price.',
    difficulty: 1
  },
  {
    id: 'fi-p-017',
    topic_id: 'fixed-income',
    question_text: 'An investor holds $10 million of bonds of a company. The probability of default over the year is 2% and the loss given default is 40%. The expected loss is:',
    option_a: '$200,000',
    option_b: '$80,000',
    option_c: '$800',
    correct_answer: 'B',
    explanation: 'Expected loss = exposure x probability of default x loss given default = $10,000,000 x 2% x 40% = $80,000. The recovery rate is 60%.',
    difficulty: 1
  },
  {
    id: 'fi-p-018',
    topic_id: 'fixed-income',
    question_text: 'A bond\'s credit spread widens while the benchmark government yield stays the same. The bond\'s price most likely:',
    option_a: 'Rises',
    option_b: 'Does not change',
    option_c: 'Falls',
    correct_answer: 'C',
    explanation: 'A wider spread means a higher required yield on the bond. With the same cash flows, a higher discount rate gives a lower price.',
    difficulty: 1
  },
  {
    id: 'fi-p-019',
    topic_id: 'fixed-income',
    question_text: 'In the event of an issuer\'s liquidation, which of the following bonds is most likely to have the highest recovery rate?',
    option_a: 'Senior secured debt',
    option_b: 'Subordinated unsecured debt',
    option_c: 'Junior subordinated debt',
    correct_answer: 'A',
    explanation: 'Senior secured debt ranks first and is backed by collateral, so it has the highest expected recovery. Subordinated debt is paid only after senior claims are satisfied.',
    difficulty: 1
  },
  {
    id: 'fi-p-020',
    topic_id: 'fixed-income',
    question_text: 'A covenant that prevents the issuer from taking on additional debt beyond a stated limit is most likely a:',
    option_a: 'Affirmative covenant',
    option_b: 'Negative covenant',
    option_c: 'Call provision',
    correct_answer: 'B',
    explanation: 'Negative covenants restrict the issuer\'s actions (more debt, asset sales, dividends). Affirmative covenants require actions, such as paying taxes and maintaining insurance.',
    difficulty: 1
  },
  {
    id: 'fi-p-021',
    topic_id: 'fixed-income',
    question_text: 'In a securitization, the special purpose entity (SPE) that buys the assets from the originator is most likely:',
    option_a: 'Responsible for the originator\'s other liabilities',
    option_b: 'Owned by the borrowers whose loans are sold',
    option_c: 'Legally separate from the originator, so that the assets are protected if the originator becomes bankrupt',
    correct_answer: 'C',
    explanation: 'The SPE (SPV) is bankruptcy-remote: the assets are sold to it, so creditors of the originator cannot claim them. Investors in the securities are then exposed to the performance of the assets rather than to the originator\'s credit.',
    difficulty: 1
  },
  {
    id: 'fi-p-022',
    topic_id: 'fixed-income',
    question_text: 'In a pool of mortgages, a sharp fall in interest rates most likely increases:',
    option_a: 'Contraction risk, as borrowers prepay and refinance',
    option_b: 'Extension risk, as borrowers prepay more slowly',
    option_c: 'Default risk of the borrowers',
    correct_answer: 'A',
    explanation: 'When rates fall, borrowers refinance, so mortgage-backed securities are repaid faster than expected and investors must reinvest at lower yields. Extension risk is the opposite: rising rates slow prepayments.',
    difficulty: 1
  },
  {
    id: 'fi-p-023',
    topic_id: 'fixed-income',
    question_text: 'A dealer borrows $10 million for 30 days in a repurchase agreement at a repo rate of 2.0% (actual/360). The interest on the repo is closest to:',
    option_a: '$200,000',
    option_b: '$16,667',
    option_c: '$20,000',
    correct_answer: 'B',
    explanation: 'Interest = amount x rate x days / 360 = $10,000,000 x 2% x 30 / 360 = $16,667. The repo is a collateralized loan, so the rate is usually lower than unsecured borrowing.',
    difficulty: 1
  },
  {
    id: 'fi-p-024',
    topic_id: 'fixed-income',
    question_text: 'A municipal bond whose interest and principal are paid from the revenue of a specific project, such as a toll road, is most likely a:',
    option_a: 'General obligation bond',
    option_b: 'Zero-coupon bond',
    option_c: 'Revenue bond',
    correct_answer: 'C',
    explanation: 'Revenue bonds are repaid from the income of the financed project. General obligation bonds are backed by the issuer\'s taxing power.',
    difficulty: 1
  },
  {
    id: 'fi-p-025',
    topic_id: 'fixed-income',
    question_text: 'An amortizing bond compared with a bullet bond of the same maturity and coupon has:',
    option_a: 'Less credit risk, because principal is repaid gradually',
    option_b: 'More credit risk, because principal is repaid at maturity',
    option_c: 'The same credit risk and a longer duration',
    correct_answer: 'A',
    explanation: 'The principal of an amortizing bond is repaid over its life, so the outstanding exposure falls over time. Its duration is also shorter than that of the bullet bond.',
    difficulty: 1
  },
  {
    id: 'fi-p-026',
    topic_id: 'fixed-income',
    question_text: 'An investor\'s holding period is equal to the Macaulay duration of the bond she buys. If interest rates rise immediately after purchase and stay at the new level, the investor\'s:',
    option_a: 'Price loss is far larger than any reinvestment income',
    option_b: 'Price loss is approximately offset by higher reinvestment income',
    option_c: 'Price gain is larger than the loss of reinvestment income',
    correct_answer: 'B',
    explanation: 'When the horizon equals the Macaulay duration, the price risk and the reinvestment risk offset each other, which is the basis of immunization.',
    difficulty: 1
  },
  {
    id: 'fi-p-027',
    topic_id: 'fixed-income',
    question_text: 'An investor buys a callable bond at a premium. The most conservative measure of its return is most likely the:',
    option_a: 'Current yield',
    option_b: 'Yield to maturity',
    option_c: 'Yield to worst',
    correct_answer: 'C',
    explanation: 'Yield to worst is the lowest of the yields to each possible call date and to maturity. For a premium bond, the call is likely, so the yield to call is typically lower than the yield to maturity.',
    difficulty: 1
  },
  {
    id: 'fi-p-028',
    topic_id: 'fixed-income',
    question_text: 'Which duration measure is most appropriate for a bond with an embedded option?',
    option_a: 'Effective duration',
    option_b: 'Macaulay duration',
    option_c: 'Modified duration',
    correct_answer: 'A',
    explanation: 'Macaulay and modified duration assume that the cash flows do not change when yields change. For bonds with options, cash flows depend on the yield, so effective duration, which uses full repricing, is the appropriate measure.',
    difficulty: 1
  },
  {
    id: 'fi-p-029',
    topic_id: 'fixed-income',
    question_text: 'A bond\'s semiannual yield to maturity is 2.4%. The bond-equivalent yield (annualized without compounding) and the effective annual yield are closest to:',
    option_a: '4.86% and 4.80%',
    option_b: '4.80% and 4.86%',
    option_c: '2.40% and 4.80%',
    correct_answer: 'B',
    explanation: 'The bond-equivalent yield is 2 x 2.4% = 4.80%. The effective annual yield is (1.024)^2 - 1 = 4.86%, which includes compounding.',
    difficulty: 1
  },
  {
    id: 'fi-p-030',
    topic_id: 'fixed-income',
    question_text: 'A 90-day Treasury bill with a face value of $100 is priced at $98.50. The bank discount yield (360-day basis) is:',
    option_a: '1.52%',
    option_b: '1.50%',
    option_c: '6.00%',
    correct_answer: 'C',
    explanation: 'Discount yield = (face - price) / face x 360 / days = (100 - 98.50) / 100 x 360 / 90 = 6.00%. It is based on face value rather than price, so it understates the true return.',
    difficulty: 1
  },
  {
    id: 'fi-p-031',
    topic_id: 'fixed-income',
    question_text: 'Investment-grade corporate bonds are rated at least:',
    option_a: 'BBB- by S&P (Baa3 by Moody\'s)',
    option_b: 'BB+ by S&P (Ba1 by Moody\'s)',
    option_c: 'A- by S&P (A3 by Moody\'s)',
    correct_answer: 'A',
    explanation: 'The lowest investment-grade rating is BBB- (S&P and Fitch) or Baa3 (Moody\'s). Bonds below this are high-yield, or speculative-grade.',
    difficulty: 1
  },
  {
    id: 'fi-p-032',
    topic_id: 'fixed-income',
    question_text: 'A corporate bond yields 5.30% and the government bond of the same maturity yields 3.90%. The G-spread is:',
    option_a: '390 basis points',
    option_b: '140 basis points',
    option_c: '930 basis points',
    correct_answer: 'B',
    explanation: 'G-spread = bond yield - government yield for the same maturity = 5.30% - 3.90% = 1.40% = 140 basis points.',
    difficulty: 1
  },
  {
    id: 'fi-p-033',
    topic_id: 'fixed-income',
    question_text: 'An inflation-linked bond has a face value of $1,000 and a 2% coupon. Over the first year the inflation rate is 2%. The first-year coupon payment is:',
    option_a: '$20.00',
    option_b: '$40.00',
    option_c: '$20.40',
    correct_answer: 'C',
    explanation: 'The principal is adjusted for inflation: $1,000 x 1.02 = $1,020. The coupon is paid on the adjusted principal: 2% x $1,020 = $20.40.',
    difficulty: 1
  },
  {
    id: 'fi-p-034',
    topic_id: 'fixed-income',
    question_text: 'A portfolio has 60% of its value in bonds with a duration of 4 and 40% in bonds with a duration of 8. The portfolio duration is:',
    option_a: '5.6',
    option_b: '6.0',
    option_c: '4.8',
    correct_answer: 'A',
    explanation: 'Portfolio duration is the market-value-weighted average of the durations: 0.60 x 4 + 0.40 x 8 = 5.6.',
    difficulty: 1
  },
  {
    id: 'fi-p-035',
    topic_id: 'fixed-income',
    question_text: 'A bond is priced at $102 with a modified duration of 5.0. The price value of a basis point (PVBP) is closest to:',
    option_a: '$0.510',
    option_b: '$0.051',
    option_c: '$0.0051',
    correct_answer: 'B',
    explanation: 'PVBP = price x modified duration x 0.0001 = $102 x 5.0 x 0.0001 = $0.051. It is the change in price for a one-basis-point change in yield.',
    difficulty: 1
  },
  {
    id: 'fi-p-036',
    topic_id: 'fixed-income',
    question_text: 'If the yield to maturity of a bond that is trading at a discount does not change, the bond\'s price over time will most likely:',
    option_a: 'Fall further below par',
    option_b: 'Stay constant',
    option_c: 'Rise toward par as maturity approaches',
    correct_answer: 'C',
    explanation: 'The \'pull to par\' effect: a discount bond\'s price accretes to par at maturity when its yield is constant.',
    difficulty: 1
  },
  {
    id: 'fi-p-037',
    topic_id: 'fixed-income',
    question_text: 'A sinking fund provision in a bond issue most likely:',
    option_a: 'Reduces credit risk for the investor but creates a reinvestment risk if the bond is called early',
    option_b: 'Increases credit risk because it uses the issuer\'s cash',
    option_c: 'Allows the investor to convert the bond into shares',
    correct_answer: 'A',
    explanation: 'Periodic retirement of the debt lowers the outstanding amount and thereby the credit risk. Bonds selected for redemption can be redeemed early at par, creating reinvestment risk for investors who hold a bond with a high coupon.',
    difficulty: 1
  },
  {
    id: 'fi-p-038',
    topic_id: 'fixed-income',
    question_text: 'A convertible bond with a conversion ratio of 25 trades at $1,100. The underlying share trades at $42. The market conversion premium ratio is closest to:',
    option_a: '4.5%',
    option_b: '4.8%',
    option_c: '9.5%',
    correct_answer: 'B',
    explanation: 'Conversion value = 25 x $42 = $1,050. Market conversion premium = $1,100 - $1,050 = $50; premium ratio = $50 / $1,050 = 4.8%.',
    difficulty: 1
  },
  {
    id: 'fi-p-039',
    topic_id: 'fixed-income',
    question_text: 'In a period of rising interest rates, the price of a floating-rate note with regular resets is most likely:',
    option_a: 'Strongly down, as for a long-term fixed-rate bond',
    option_b: 'Strongly up, because the coupon increases',
    option_c: 'Little changed, because the coupon adjusts to the new rates',
    correct_answer: 'C',
    explanation: 'The coupon of an FRN resets to market rates, so the price stays close to par. A fixed-rate bond would lose value when rates rise.',
    difficulty: 1
  },
  {
    id: 'fi-p-040',
    topic_id: 'fixed-income',
    question_text: 'According to the liquidity preference theory of the term structure, forward rates are most likely:',
    option_a: 'Higher than the expected future spot rates, because of a liquidity premium',
    option_b: 'Equal to the expected future spot rates',
    option_c: 'Lower than the expected future spot rates',
    correct_answer: 'A',
    explanation: 'Investors demand a premium to hold longer-term bonds, so forward rates include a liquidity premium. Under the pure expectations theory, forward rates equal expected future spot rates.',
    difficulty: 1
  },
  {
    id: 'fi-p-041',
    topic_id: 'fixed-income',
    question_text: 'A pension fund wants to immunize a single liability due in 7 years. The portfolio should most likely have:',
    option_a: 'A duration longer than 7 years to benefit from falling rates',
    option_b: 'Present value at least equal to the liability\'s and a Macaulay duration of 7 years',
    option_c: 'A duration equal to the modified duration of the liability, with a lower present value',
    correct_answer: 'B',
    explanation: 'To immunize, the portfolio\'s Macaulay duration should match the liability\'s horizon and its present value must be at least that of the liability. This offsets the price and reinvestment effects of yield changes.',
    difficulty: 1
  },
  {
    id: 'fi-p-042',
    topic_id: 'fixed-income',
    question_text: 'A 5-year bond with a face value of $100 and a 5% annual coupon was bought at $95.79, which corresponds to a yield to maturity of 6%. One year later, just after the coupon is paid, the yield is unchanged at 6%. The bond\'s price is closest to:',
    option_a: '$95.79',
    option_b: '$100.00',
    option_c: '$96.53',
    correct_answer: 'C',
    explanation: 'With 4 years remaining: price = 5 / 1.06 + 5 / 1.06^2 + 5 / 1.06^3 + 105 / 1.06^4 = $96.53. The price moves toward par as time passes at a constant yield.',
    difficulty: 1
  },
  {
    id: 'fi-p-043',
    topic_id: 'fixed-income',
    question_text: 'A make-whole call provision most likely:',
    option_a: 'Makes it expensive for the issuer to call the bond because the call price is the present value of the remaining payments at a low discount rate',
    option_b: 'Lets the issuer call the bond at par at any time',
    option_c: 'Gives bondholders the right to sell the bond back to the issuer at par',
    correct_answer: 'A',
    explanation: 'The make-whole call price is the PV of the remaining cash flows discounted at a small spread over a government yield. Since this is usually above the market value, the issuer rarely uses it, and it gives little option value to the issuer.',
    difficulty: 1
  },
  {
    id: 'fi-p-044',
    topic_id: 'fixed-income',
    question_text: 'In the bond market, most trading in corporate bonds most likely takes place:',
    option_a: 'On a centralized exchange with a single order book',
    option_b: 'Over the counter through dealers',
    option_c: 'Directly between the issuer and the investor at par',
    correct_answer: 'B',
    explanation: 'Most bonds are traded over the counter, where dealers quote bids and offers. Trading is less liquid than that of equities, and many bonds trade rarely.',
    difficulty: 1
  },
  {
    id: 'fi-p-045',
    topic_id: 'fixed-income',
    question_text: 'A bond indenture most likely names a trustee. The trustee\'s role is to:',
    option_a: 'Guarantee the payment of the bond\'s coupons',
    option_b: 'Set the interest rate of the bond each period',
    option_c: 'Act on behalf of bondholders and monitor the issuer\'s compliance with the covenants',
    correct_answer: 'C',
    explanation: 'The trustee is an independent institution that represents bondholders, monitors covenants and takes legal action in a default. It does not guarantee the payments.',
    difficulty: 1
  },
  {
    id: 'fi-p-046',
    topic_id: 'fixed-income',
    question_text: 'The I-spread of a bond is most likely the difference between the bond\'s yield and:',
    option_a: 'The interpolated swap rate of the same maturity',
    option_b: 'The yield of a government bond with the next-closest maturity',
    option_c: 'The zero-volatility yield curve spread',
    correct_answer: 'A',
    explanation: 'The interpolated spread (I-spread) measures a bond\'s yield over the swap rate curve for the same maturity. The G-spread uses government yields instead.',
    difficulty: 1
  },
  {
    id: 'fi-p-047',
    topic_id: 'fixed-income',
    question_text: 'Which of the following is an assumption of the yield to maturity calculation?',
    option_a: 'The bond is sold after one year at its face value',
    option_b: 'The bond is held to maturity and all coupons are reinvested at the yield to maturity',
    option_c: 'The coupons are reinvested at the coupon rate',
    correct_answer: 'B',
    explanation: 'The YTM is the internal rate of return on a bond held to maturity, with all promised payments made on time and reinvested at the YTM itself. The realized return differs if rates change or the issuer defaults.',
    difficulty: 1
  },
  {
    id: 'fi-p-048',
    topic_id: 'fixed-income',
    question_text: 'The credit rating assigned to a government\'s debt issued in its own currency is most likely:',
    option_a: 'Lower than the rating of its foreign-currency debt',
    option_b: 'Unrelated to the government\'s ability to print currency',
    option_c: 'Higher than or equal to the rating of its foreign-currency debt',
    correct_answer: 'C',
    explanation: 'A government can create money to repay debt in its own currency, which lowers the credit risk of local-currency debt compared with foreign-currency debt that it cannot print.',
    difficulty: 1
  },
  {
    id: 'fi-p-049',
    topic_id: 'fixed-income',
    question_text: 'Which of the following instruments is most likely traded in the money market?',
    option_a: 'Treasury bills and commercial paper',
    option_b: 'Thirty-year government bonds',
    option_c: 'Common shares',
    correct_answer: 'A',
    explanation: 'Money market instruments have maturities of one year or less, such as Treasury bills, commercial paper and certificates of deposit. Long-term bonds are traded in the capital market.',
    difficulty: 1
  },
  {
    id: 'fi-p-050',
    topic_id: 'fixed-income',
    question_text: 'The Macaulay duration of a 5-year zero-coupon bond is closest to:',
    option_a: '2.5 years',
    option_b: '5.0 years',
    option_c: '4.0 years',
    correct_answer: 'B',
    explanation: 'A zero-coupon bond makes a single payment at maturity, so the weighted average time to receive the cash flows equals its maturity: 5.0 years. A coupon bond has a Macaulay duration below its maturity.',
    difficulty: 1
  }
];
