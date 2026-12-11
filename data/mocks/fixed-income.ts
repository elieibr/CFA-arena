import { mock, questionFactory } from './helpers'

// Questions originales CharterPath, Fixed Income, mocks A à D.

const T = 'fixed-income'
const TITLE = 'Fixed Income'

const FEAT = 'Fixed-Income Instrument Features'
const TYPES = 'Fixed-Income Cash Flows and Types'
const ISSUE = 'Fixed-Income Issuance and Trading'
const CORP = 'Fixed-Income Markets for Corporate Issuers'
const GOVT = 'Fixed-Income Markets for Government Issuers'
const VAL = 'Fixed-Income Bond Valuation: Prices and Yields'
const YLD = 'Yield and Yield Spread Measures for Fixed-Rate Bonds'
const FRN = 'Yield and Yield Spread Measures for Floating-Rate Instruments'
const CURVE = 'The Term Structure of Interest Rates: Spot, Par, and Forward Curves'
const IRR = 'Interest Rate Risk and Return'
const DUR = 'Yield-Based Bond Duration Measures and Properties'
const CONV = 'Yield-Based Bond Convexity and Portfolio Properties'
const EMP = 'Curve-Based and Empirical Fixed-Income Risk Measures'
const CREDIT = 'Credit Risk'
const SOV = 'Credit Analysis for Government Issuers'
const CORPCR = 'Credit Analysis for Corporate Issuers'
const SEC = 'Fixed-Income Securitization'
const ABS = 'Asset-Backed Security (ABS) Instrument and Market Features'
const MBS = 'Mortgage-Backed Security (MBS) Instrument and Market Features'

// ---------------------------------------------------------------- Mock A
const a = questionFactory('fi', 'A')
export const fixedIncomeMockA = mock(T, 'A', TITLE, [
  a(1, FEAT,
    'Which of the following is most likely a negative (restrictive) covenant in a bond indenture?',
    [
      'The issuer must maintain insurance on its assets.',
      'The issuer may not pledge its assets to other lenders.',
      'The issuer must provide audited financial statements every year.',
    ], 'B',
    'Negative covenants restrict the issuer\'s actions, for example by limiting additional debt, asset sales or pledging assets (negative pledge). Maintaining insurance and providing financial statements are affirmative covenants.'),
  a(2, TYPES,
    'A sinking fund provision in a bond issue most likely:',
    [
      'requires the issuer to retire a portion of the bond issue periodically before maturity.',
      'allows bondholders to convert their bonds into shares.',
      'increases the credit risk of the bond.',
    ], 'A',
    'A sinking fund requires the issuer to repay part of the principal over the life of the bond, which reduces credit risk. However, bondholders face reinvestment risk if their bonds are retired when rates are low.'),
  a(3, VAL,
    'A three-year bond pays an annual coupon of 6% and has a yield to maturity of 5%. Its price per 100 of par is closest to:',
    ['97.33', '100.00', '102.72'], 'C',
    '$$P = \\frac{6}{1.05} + \\frac{6}{1.05^2} + \\frac{106}{1.05^3} = 102.72$$\n\nThe coupon rate is above the yield, so the bond trades at a premium.'),
  a(4, YLD,
    'A bond with an annual coupon of 6 trades at 102.72 per 100 of par. Its current yield is closest to:',
    ['5.00%', '5.84%', '6.00%'], 'B',
    'Current yield $= \\text{annual coupon} / \\text{price} = 6 / 102.72 = 5.84\\%$. It ignores the capital loss from the premium amortizing to par, so it overstates the return of a premium bond compared with its yield to maturity (5%).'),
  a(5, CURVE,
    'The one-year spot rate is 3% and the two-year spot rate is 4% (annual compounding). The price of a two-year bond with a 5% annual coupon is closest to:',
    ['100.00', '101.93', '102.78'], 'B',
    'Each cash flow is discounted at the spot rate for its own maturity:\n\n$$P = \\frac{5}{1.03} + \\frac{105}{1.04^2} = 4.85 + 97.08 = 101.93$$'),
  a(6, CURVE,
    'The one-year spot rate is 3% and the two-year spot rate is 4%. The one-year forward rate one year from now (1y1y) is closest to:',
    ['3.50%', '4.00%', '5.01%'], 'C',
    '$$(1 + S_2)^2 = (1 + S_1)(1 + f_{1,1}) \\Rightarrow f_{1,1} = \\frac{1.04^2}{1.03} - 1 = 5.01\\%$$\n\nWhen the spot curve slopes upward, forward rates are above spot rates.'),
  a(7, DUR,
    'A bond has a Macaulay duration of 4.5 and a yield to maturity of 6% (annual compounding). If its yield rises by 50 basis points, the approximate percentage price change is closest to:',
    ['−2.12%', '−2.25%', '−4.25%'], 'A',
    'Modified duration $= 4.5 / 1.06 = 4.245$.\n\n$$\\%\\Delta P \\approx -4.245 \\times 0.0050 = -2.12\\%$$\n\n−2.25% uses Macaulay duration directly, and −4.25% forgets to multiply by the yield change.'),
  a(8, CONV,
    'A bond has a modified duration of 7.0 and an annual convexity of 60. If its yield falls by 100 basis points, the estimated percentage price change is closest to:',
    ['+6.70%', '+7.00%', '+7.30%'], 'C',
    '$$\\%\\Delta P \\approx -ModD \\times \\Delta y + \\tfrac{1}{2} \\times C \\times (\\Delta y)^2 = -7(-0.01) + 0.5(60)(0.0001) = 7.00\\% + 0.30\\% = 7.30\\%$$\n\nThe convexity adjustment is always positive for an option-free bond.'),
  a(9, CURVE,
    'Exhibit 1 shows the government yield curve. Under the pure expectations theory, its shape most likely indicates that:',
    [
      'short-term interest rates are expected to rise.',
      'short-term interest rates are expected to fall.',
      'investors demand no compensation for holding longer-term bonds.',
    ], 'A',
    'Under pure expectations, forward rates are unbiased predictors of future spot rates. An upward-sloping curve means forward rates exceed current spot rates, so the market expects short-term rates to rise. Liquidity preference theory would add a term premium to this explanation.',
    [
      {
        kind: 'chart',
        type: 'line',
        title: 'Exhibit 1: Government yield curve',
        xLabel: 'Maturity (years)',
        yLabel: 'Yield',
        series: [{ name: 'Yield', points: [[1, 3.0], [2, 3.3], [3, 3.5], [5, 3.8], [7, 4.0], [10, 4.2], [20, 4.5], [30, 4.6]] }],
        valueSuffix: '%',
      },
    ]),
  a(10, CREDIT,
    'A bond has an annual probability of default of 2% and an expected recovery rate of 40%. Its expected loss, as a percentage of the exposure, is closest to:',
    ['0.8%', '1.2%', '2.0%'], 'B',
    'Expected loss = probability of default × loss given default. LGD $= 1 - 40\\% = 60\\%$, so $EL = 2\\% \\times 60\\% = 1.2\\%$. 0.8% multiplies by the recovery rate instead of the loss rate.'),
  a(11, CORPCR,
    'A company has total debt of 600 and EBITDA of 150. Its debt-to-EBITDA ratio is closest to:',
    ['0.25x', '4.0x', '6.0x'], 'B',
    'Debt/EBITDA $= 600 / 150 = 4.0\\times$. A higher ratio indicates higher leverage and lower capacity to repay debt from operating cash flow, so credit risk is higher.'),
  a(12, SEC,
    'In a securitization with senior, mezzanine and equity tranches, the subordinated tranches most likely provide:',
    [
      'internal credit enhancement to the senior tranche.',
      'external credit enhancement through a bank guarantee.',
      'protection against prepayment risk to all tranches equally.',
    ], 'A',
    'Losses on the collateral are absorbed first by the most junior tranches (the "waterfall"). This subordination is a form of internal credit enhancement that allows the senior tranche to receive a higher rating than the underlying pool.'),
])

// ---------------------------------------------------------------- Mock B
const b = questionFactory('fi', 'B')
export const fixedIncomeMockB = mock(T, 'B', TITLE, [
  b(1, ISSUE,
    'Compared with a public offering, a private placement of bonds most likely:',
    [
      'involves more disclosure and registration with regulators.',
      'is sold to a small group of qualified investors and is less liquid.',
      'is underwritten through an auction open to all investors.',
    ], 'B',
    'Private placements are sold directly to a limited number of qualified (often institutional) investors. They are not registered for public trading, are less liquid and often have more customized terms.'),
  b(2, GOVT,
    'Bonds issued by an agency that is owned or sponsored by a national government, but not directly by the government itself, are best described as:',
    ['sovereign bonds.', 'quasi-government bonds.', 'supranational bonds.'], 'B',
    'Quasi-government (agency) bonds are issued by entities owned or sponsored by governments, such as development or housing agencies. They may carry an implicit or explicit government guarantee. Supranational bonds are issued by multilateral institutions such as the World Bank.'),
  b(3, VAL,
    'A five-year zero-coupon bond has a yield to maturity of 4.00% quoted on a semiannual bond basis. Its price per 100 of par is closest to:',
    ['80.00', '82.03', '82.19'], 'B',
    'With semiannual compounding, the periodic rate is 2% over 10 periods:\n\n$$P = \\frac{100}{1.02^{10}} = 82.03$$\n\n82.19 uses annual compounding ($100/1.04^5$).'),
  b(4, VAL,
    'All else equal, as a premium bond approaches maturity its price will most likely:',
    ['increase above its current level.', 'decrease toward par value.', 'remain constant.'], 'B',
    'If the yield does not change, a bond\'s price converges to par as maturity approaches ("pull to par"). A premium bond\'s price therefore declines toward par, and a discount bond\'s price rises toward par.'),
  b(5, YLD,
    'A bond has a yield to maturity of 6.00% quoted on a semiannual bond basis. The equivalent annual yield (effective annual rate) is closest to:',
    ['5.91%', '6.00%', '6.09%'], 'C',
    '$$\\left(1 + \\frac{0.06}{2}\\right)^2 - 1 = 1.03^2 - 1 = 6.09\\%$$\n\nMore frequent compounding gives a higher effective annual yield.'),
  b(6, FRN,
    'A floating-rate note has a quoted margin of 120 basis points over the market reference rate. Because of a credit downgrade, investors now require a discount margin of 180 basis points. On the next reset date, the note will most likely trade:',
    ['at par.', 'at a premium to par.', 'at a discount to par.'], 'C',
    'When the required (discount) margin exceeds the quoted margin, the note\'s coupons are too low for its current credit risk, so it trades below par. If the two margins were equal, it would trade at par on reset dates.'),
  b(7, FRN,
    'A 180-day money market instrument is quoted at a discount rate of 4.00% using a 360-day year. Its price per 100 of face value is closest to:',
    ['96.00', '98.00', '98.04'], 'B',
    '$$PV = FV \\times \\left(1 - \\frac{\\text{days}}{\\text{year}} \\times DR\\right) = 100 \\times \\left(1 - \\frac{180}{360} \\times 0.04\\right) = 98.00$$\n\n98.04 treats 4% as an add-on rate, and 96.00 ignores the time fraction.'),
  b(8, DUR,
    'All else equal, which bond has the highest Macaulay duration?',
    [
      'A 10-year bond with a 6% coupon.',
      'A 10-year bond with a 2% coupon.',
      'A 5-year bond with a 2% coupon.',
    ], 'B',
    'Duration increases with maturity and decreases with the coupon rate (lower coupons put more weight on the final principal payment). The 10-year 2% bond therefore has the highest duration. A zero-coupon bond\'s Macaulay duration equals its maturity.'),
  b(9, CONV,
    'A portfolio is invested 60% in a bond with a modified duration of 4 and 40% in a bond with a modified duration of 9. The portfolio\'s modified duration is closest to:',
    ['5.0', '6.0', '6.5'], 'B',
    'Portfolio duration is approximately the market-value-weighted average of the bonds\' durations: $0.60 \\times 4 + 0.40 \\times 9 = 6.0$. 6.5 is the simple average.'),
  b(10, EMP,
    'A callable bond is priced at 100.00. If the benchmark yield curve shifts down by 25 basis points, its price rises to 101.50; if the curve shifts up by 25 basis points, its price falls to 98.70. The bond\'s effective duration is closest to:',
    ['2.8', '5.6', '11.2'], 'B',
    '$$EffDur = \\frac{PV_- - PV_+}{2 \\times PV_0 \\times \\Delta \\text{Curve}} = \\frac{101.50 - 98.70}{2 \\times 100 \\times 0.0025} = 5.6$$\n\nEffective duration is used for bonds with embedded options, because their cash flows change when rates change.'),
  b(11, CREDIT,
    'A corporate bond has a modified duration of 6. If its credit spread widens by 50 basis points while the benchmark yield is unchanged, its price will change by approximately:',
    ['−0.5%', '−3.0%', '−6.0%'], 'B',
    '$$\\%\\Delta P \\approx -\\text{duration} \\times \\Delta\\text{spread} = -6 \\times 0.0050 = -3.0\\%$$\n\nWidening spreads, for example after a downgrade, reduce bond prices.'),
  b(12, MBS,
    'When mortgage rates fall significantly, holders of mortgage pass-through securities most likely face:',
    ['extension risk.', 'contraction risk.', 'no prepayment risk.'], 'B',
    'Lower rates encourage borrowers to refinance, so prepayments accelerate. Investors receive principal earlier than expected and must reinvest it at lower rates: this is contraction risk. Extension risk arises when rates rise and prepayments slow.'),
])

// ---------------------------------------------------------------- Mock C
const c = questionFactory('fi', 'C')
export const fixedIncomeMockC = mock(T, 'C', TITLE, [
  c(1, FEAT,
    'The coupon rate of a floating-rate note is most likely reset as:',
    [
      'a fixed percentage of par, set at issuance.',
      'a market reference rate plus a quoted margin.',
      'the issuer\'s current dividend yield.',
    ], 'B',
    'An FRN\'s coupon is reset periodically to a market reference rate (MRR, such as SOFR) plus a quoted margin that reflects the issuer\'s credit risk at issuance. Its price stays close to par on reset dates if credit risk is unchanged.'),
  c(2, TYPES,
    'For a capital-indexed inflation-linked bond, which element is adjusted for inflation?',
    ['Only the coupon rate.', 'The principal, on which a fixed coupon rate is paid.', 'Neither; only the maturity changes.'], 'B',
    'In a capital-indexed bond (the most common structure, as for TIPS), the principal is adjusted for inflation, and the fixed coupon rate is applied to the adjusted principal. Both coupons and the final repayment therefore rise with inflation.'),
  c(3, CORP,
    'Issuers of commercial paper most likely maintain backup lines of credit in order to:',
    [
      'reduce the risk that they cannot roll over maturing paper.',
      'increase the yield paid to investors.',
      'extend the maturity of the paper beyond one year.',
    ], 'A',
    'Commercial paper is short-term and usually repaid by issuing new paper. Backup lines of credit from banks protect investors against rollover risk, for example if market conditions prevent the issuer from refinancing.'),
  c(4, VAL,
    'A bond\'s full price is 101.50 per 100 of par. It pays an annual coupon of 6%, and 120 days have passed since the last coupon (30/360 day count). The flat price is closest to:',
    ['99.50', '101.50', '103.50'], 'A',
    'Accrued interest $= 6 \\times \\frac{120}{360} = 2.00$.\n\n$$\\text{Flat price} = \\text{full price} - \\text{accrued interest} = 101.50 - 2.00 = 99.50$$\n\nThe flat (clean) price is the quoted price; the buyer pays the full (dirty) price.'),
  c(5, YLD,
    'The constant spread that, when added to each spot rate on the government spot curve, makes the present value of a bond\'s cash flows equal to its price is the:',
    ['G-spread.', 'I-spread.', 'Z-spread.'], 'C',
    'The Z-spread (zero-volatility spread) is a constant spread over the entire spot curve. The G-spread is the difference between the bond\'s yield and an interpolated government bond yield, and the I-spread uses swap rates.'),
  c(6, CURVE,
    'The one-year spot rate is 2% and the two-year spot rate is 3% (annual compounding). The two-year par rate is closest to:',
    ['2.50%', '2.99%', '3.00%'], 'B',
    'The par rate is the coupon that makes a bond priced at par:\n\n$$\\frac{c}{1.02} + \\frac{1 + c}{1.03^2} = 1 \\Rightarrow c = \\frac{1 - 1/1.03^2}{1/1.02 + 1/1.03^2} = 2.99\\%$$\n\nWith an upward-sloping spot curve, the par rate is slightly below the longest spot rate.'),
  c(7, IRR,
    'An investor\'s investment horizon equals the Macaulay duration of the bond she holds. If interest rates change once, immediately after purchase, the investor is most likely:',
    [
      'exposed mainly to market price risk.',
      'exposed mainly to coupon reinvestment risk.',
      'protected, because market price risk and reinvestment risk offset each other.',
    ], 'C',
    'When the horizon equals the Macaulay duration, the gain (or loss) on reinvested coupons offsets the loss (or gain) on the sale price, so the horizon yield is approximately the original yield. Shorter horizons are dominated by price risk, longer ones by reinvestment risk.'),
  c(8, DUR,
    'A bond position has a par value of 1,000,000, a price of 98 per 100 of par and a modified duration of 5. Its price value of a basis point (PVBP) is closest to:',
    ['490', '500', '4,900'], 'A',
    'Market value $= 980{,}000$. Money duration $= 5 \\times 980{,}000 = 4{,}900{,}000$.\n\n$$PVBP = \\text{money duration} \\times 0.0001 = 490$$\n\nThe position loses about 490 for each 1 bp increase in yield.'),
  c(9, CONV,
    'Exhibit 1 shows the price–yield relationship of a 10-year, 5% annual-coupon bond. Starting from a yield of 5%, the bond\'s price change for a 100 bp decrease in yield, compared with a 100 bp increase, is most likely:',
    ['larger in absolute value.', 'smaller in absolute value.', 'the same in absolute value.'], 'A',
    'The curve is convex: a 100 bp fall raises the price by 8.11 (to 108.11), while a 100 bp rise lowers it by 7.36 (to 92.64). Positive convexity benefits holders of option-free bonds, since gains exceed losses for equal yield changes.',
    [
      {
        kind: 'chart',
        type: 'line',
        title: 'Exhibit 1: Price–yield curve',
        xLabel: 'Yield to maturity (%)',
        yLabel: 'Price',
        series: [{ name: 'Price', points: [[1, 137.89], [2, 126.95], [3, 117.06], [4, 108.11], [5, 100.0], [6, 92.64], [7, 85.95], [8, 79.87], [9, 74.33]] }],
      },
    ]),
  c(10, SOV,
    'A sovereign government\'s local currency bonds are most likely rated:',
    [
      'lower than its foreign currency bonds.',
      'higher than or equal to its foreign currency bonds.',
      'below investment grade in all cases.',
    ], 'B',
    'A government can raise taxes and, if it controls its central bank, print its own currency to service local currency debt. Foreign currency debt depends on access to foreign exchange, so it typically carries a rating equal to or lower than local currency debt.'),
  c(11, CORPCR,
    'Based on Exhibit 1, which type of debt most likely has the highest expected recovery rate in default?',
    ['Senior secured debt.', 'Senior unsecured debt.', 'Subordinated debt.'], 'A',
    'Higher-ranking claims are paid first from the issuer\'s assets, and secured debt also has a claim on specific collateral. Historically, senior secured debt has the highest average recovery rates and subordinated debt the lowest.',
    [
      {
        kind: 'table',
        title: 'Exhibit 1: Average historical recovery rates (illustrative)',
        columns: ['Seniority', 'Average recovery'],
        rows: [
          ['Senior secured', '~60%'],
          ['Senior unsecured', '~40%'],
          ['Subordinated', '~25%'],
        ],
      },
    ]),
  c(12, ABS,
    'Compared with an asset-backed security, a covered bond most likely:',
    [
      'gives investors recourse to both the issuing bank and the cover pool.',
      'removes the assets from the issuer\'s balance sheet.',
      'has a static pool of assets that cannot be replaced.',
    ], 'A',
    'Covered bonds offer dual recourse: investors have a claim on the issuer and a priority claim on the cover pool, which stays on the issuer\'s balance sheet and must be replenished if assets default or prepay. ABS transfer assets to a bankruptcy-remote special purpose entity.'),
])

// ---------------------------------------------------------------- Mock D
const d = questionFactory('fi', 'D')
export const fixedIncomeMockD = mock(T, 'D', TITLE, [
  d(1, ISSUE,
    'In an underwritten bond offering, the investment bank most likely:',
    [
      'acts only as an agent and does not bear the risk of unsold bonds.',
      'guarantees the sale of the issue at a negotiated price and bears the risk of unsold bonds.',
      'sells the bonds through a public auction run by the government.',
    ], 'B',
    'In an underwritten (firm commitment) offering, the bank buys the issue at a negotiated price and resells it, bearing the price risk. In a best-efforts offering, the bank acts only as an agent.'),
  d(2, GOVT,
    'A dealer enters into a repurchase agreement using government bonds with a market value of 10 million as collateral. The haircut is 2%. The amount of cash the dealer receives is closest to:',
    ['9.8 million', '10.0 million', '10.2 million'], 'A',
    'The haircut (repo margin) protects the cash lender against a fall in collateral value: $10 \\times (1 - 2\\%) = 9.8$ million. The dealer later repurchases the bonds at a slightly higher price, which reflects the repo rate.'),
  d(3, VAL,
    'An analyst estimates the yield of an illiquid four-year corporate bond using two comparable bonds: a three-year bond yielding 3.0% and a five-year bond yielding 4.0%. Using matrix pricing with linear interpolation, the estimated yield is closest to:',
    ['3.0%', '3.5%', '4.0%'], 'B',
    'Four years is halfway between three and five years, so linear interpolation gives $3.0\\% + \\frac{4 - 3}{5 - 3} \\times (4.0\\% - 3.0\\%) = 3.5\\%$. The bond is then priced by discounting its cash flows at this yield.'),
  d(4, YLD,
    'For a callable bond, yield-to-worst is best described as:',
    [
      'the highest of the yield to maturity and the yields to each call date.',
      'the lowest of the yield to maturity and the yields to each call date.',
      'the yield to the first call date only.',
    ], 'B',
    'Yield-to-worst is the most conservative yield measure: the lowest among the yield to maturity and the yields calculated to each possible call date, using the call prices.'),
  d(5, CURVE,
    'When the spot yield curve is upward sloping, the forward curve most likely:',
    ['lies below the spot curve.', 'lies above the spot curve.', 'coincides with the spot curve.'], 'B',
    'Spot rates are geometric averages of the one-period forward rates. If spot rates rise with maturity, the forward rates that extend them must be higher than the spot rates, so the forward curve lies above the spot curve.'),
  d(6, IRR,
    'An investor with a short investment horizon, relative to the Macaulay duration of her bond, is most exposed to:',
    ['market price risk.', 'coupon reinvestment risk.', 'neither type of risk.'], 'A',
    'With a short horizon, the bond must be sold well before maturity, so its sale price is the dominant risk: a rise in rates reduces the price more than it increases reinvestment income. Long-horizon investors are mainly exposed to reinvestment risk.'),
  d(7, DUR,
    'A bond trades at 95.00 and has a modified duration of 8. If its yield increases by 20 basis points, its new price is closest to:',
    ['93.48', '94.81', '96.52'], 'A',
    '$$\\%\\Delta P \\approx -8 \\times 0.0020 = -1.6\\% \\Rightarrow P \\approx 95.00 \\times (1 - 0.016) = 93.48$$\n\n96.52 adds the change instead of subtracting it.'),
  d(8, CONV,
    'At low yields, when the call price limits further price appreciation, a callable bond most likely exhibits:',
    ['positive convexity.', 'negative convexity.', 'zero duration.'], 'B',
    'As yields fall, the issuer becomes more likely to call the bond, so its price is capped near the call price. Price gains become smaller than losses for equal yield changes: the bond has negative convexity in this region.'),
  d(9, EMP,
    'For high-yield bonds, empirical duration is most likely lower than analytical duration because:',
    [
      'credit spreads tend to narrow when government yields rise, partly offsetting the rate change.',
      'high-yield bonds have longer maturities.',
      'high-yield bonds pay no coupons.',
    ], 'A',
    'Rising government yields often occur in strong economies, when credit spreads narrow. The offset dampens the bond\'s actual sensitivity to benchmark rates, so empirical (regression-based) duration is lower than duration measures that assume spreads are constant.'),
  d(10, CREDIT,
    'A bond has a modified duration of 5 and a convexity of 30. After a downgrade, its credit spread widens by 100 basis points. Its percentage price change is closest to:',
    ['−5.15%', '−5.00%', '−4.85%'], 'C',
    '$$\\%\\Delta P \\approx -5 \\times 0.01 + \\tfrac{1}{2} \\times 30 \\times 0.01^2 = -5.00\\% + 0.15\\% = -4.85\\%$$\n\nThe convexity adjustment slightly reduces the loss.'),
  d(11, SEC,
    'Which of the following is most likely a benefit of securitization for the financial system?',
    [
      'It allows banks to originate more loans by transferring assets off their balance sheets.',
      'It eliminates credit risk from the economy.',
      'It increases the cost of funding for borrowers.',
    ], 'A',
    'Securitization lets originators sell loans to investors, freeing capital to make new loans. It can lower funding costs and improve liquidity. Credit risk is transferred to investors, not eliminated.'),
  d(12, MBS,
    'In a collateralized mortgage obligation (CMO) with planned amortization class (PAC) and support tranches, the support tranche most likely:',
    [
      'absorbs most of the prepayment risk to give the PAC tranche more predictable cash flows.',
      'has no prepayment risk.',
      'is paid before the PAC tranche in all circumstances.',
    ], 'A',
    'Support (companion) tranches receive principal faster when prepayments are high and slower when they are low, which keeps PAC payments close to schedule within a range of prepayment speeds. Support tranches therefore bear most of the contraction and extension risk.'),
])
