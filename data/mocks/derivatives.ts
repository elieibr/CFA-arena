import { mock, questionFactory } from './helpers'

// Questions originales CharterPath, Derivatives, mocks A à D.

const T = 'derivatives'
const TITLE = 'Derivatives'

const FEAT = 'Derivative Instrument and Derivative Market Features'
const INSTR = 'Forward Commitment and Contingent Claim Features and Instruments'
const USES = 'Derivative Benefits, Risks, and Issuer and Investor Uses'
const CARRY = 'Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives'
const FWD = 'Pricing and Valuation of Forward Contracts'
const FUT = 'Pricing and Valuation of Futures Contracts'
const SWAP = 'Pricing and Valuation of Interest Rate and Other Swaps'
const OPT = 'Pricing and Valuation of Options'
const PCP = 'Option Replication Using Put–Call Parity'
const BINO = 'Valuing a Derivative Using a One-Period Binomial Model'

// ---------------------------------------------------------------- Mock A
const a = questionFactory('dv', 'A')
export const derivativesMockA = mock(T, 'A', TITLE, [
  a(1, FEAT,
    'Compared with over-the-counter derivatives, exchange-traded derivatives are most likely:',
    [
      'customized to the needs of each counterparty.',
      'standardized and cleared through a central counterparty.',
      'exposed to higher counterparty credit risk.',
    ], 'B',
    'Exchange-traded derivatives have standardized terms and are cleared through a central counterparty that guarantees performance, with margin requirements. OTC derivatives are customized and, unless centrally cleared, carry more counterparty risk.'),
  a(2, CARRY,
    'A stock trades at 100. It will pay a dividend whose present value is 2.00 before a one-year forward contract expires. The risk-free rate is 5% (annual compounding). The no-arbitrage forward price is closest to:',
    ['102.90', '103.00', '105.00'], 'A',
    'Benefits of holding the underlying (the dividend) reduce the forward price:\n\n$$F_0 = (S_0 - PV(\\text{dividends})) \\times (1 + r)^T = (100 - 2) \\times 1.05 = 102.90$$\n\n105.00 ignores the dividend.'),
  a(3, OPT,
    'Exhibit 1 shows the profit at expiration of a long position in a call option. The breakeven price of the underlying at expiration is closest to:',
    ['46', '50', '54'], 'C',
    'The option has a strike price of 50 and a premium of 4 (the maximum loss). The buyer breaks even when the payoff equals the premium: $S_T = K + c_0 = 50 + 4 = 54$.',
    [
      {
        kind: 'chart',
        type: 'line',
        title: 'Exhibit 1: Long call, profit at expiration',
        xLabel: 'Price of the underlying at expiration',
        yLabel: 'Profit',
        series: [{ name: 'Profit', points: [[30, -4], [50, -4], [70, 16]] }],
        hideDots: true,
      },
    ]),
  a(4, PCP,
    'A stock trades at 52. A one-year European call with a strike price of 50 costs 6.00, and the risk-free rate is 5% (annual compounding). Using put–call parity, the price of a one-year European put with the same strike is closest to:',
    ['1.62', '4.00', '8.00'], 'A',
    'Put–call parity: $S_0 + p_0 = c_0 + \\dfrac{K}{(1 + r)^T}$, so:\n\n$$p_0 = 6.00 + \\frac{50}{1.05} - 52 = 6.00 + 47.62 - 52 = 1.62$$\n\n4.00 ignores discounting of the strike price.'),
  a(5, BINO,
    'A stock trades at 50. In one year it will be either 60 or 40. The risk-free rate is 5%. Using a one-period binomial model, the value of a one-year European call with a strike price of 50 is closest to:',
    ['5.00', '5.95', '6.25'], 'B',
    'Up factor $u = 1.2$, down factor $d = 0.8$. The risk-neutral probability is:\n\n$$q = \\frac{1 + r - d}{u - d} = \\frac{1.05 - 0.80}{1.20 - 0.80} = 0.625$$\n\nThe call pays 10 in the up state and 0 in the down state:\n\n$$c_0 = \\frac{0.625 \\times 10 + 0.375 \\times 0}{1.05} = 5.95$$\n\n6.25 forgets to discount.'),
  a(6, USES,
    'A company that hedges its future purchases of a commodity with a long forward contract most likely:',
    [
      'locks in the purchase price but gives up the benefit of a fall in the commodity price.',
      'keeps the benefit of a fall in price while being protected against a rise.',
      'pays an upfront premium to the counterparty.',
    ], 'A',
    'A forward commitment fixes the price for both parties: the company is protected if prices rise but cannot benefit if they fall. Buying a call option would keep the downside benefit, at the cost of an upfront premium.'),
])

// ---------------------------------------------------------------- Mock B
const b = questionFactory('dv', 'B')
export const derivativesMockB = mock(T, 'B', TITLE, [
  b(1, INSTR,
    'In a credit default swap, the protection buyer most likely:',
    [
      'pays periodic premiums and receives a payment if a credit event occurs.',
      'receives periodic premiums and pays if a credit event occurs.',
      'pays a floating interest rate and receives a fixed rate.',
    ], 'A',
    'The CDS protection buyer pays a periodic premium (the CDS spread) to the protection seller, who compensates the buyer for losses if the reference entity experiences a credit event such as default.'),
  b(2, FWD,
    'Six months ago, an investor entered a one-year long forward contract at a forward price of 105. The underlying now trades at 108 and the risk-free rate is 5% (annual compounding). The value of the long forward position is closest to:',
    ['3.00', '5.53', '8.00'], 'B',
    'The value of a long forward during its life is the current spot price minus the present value of the forward price, discounted over the remaining 0.5 years:\n\n$$V_t = S_t - \\frac{F_0}{(1 + r)^{T - t}} = 108 - \\frac{105}{1.05^{0.5}} = 108 - 102.47 = 5.53$$\n\n3.00 ignores discounting.'),
  b(3, FUT,
    'Which of the following is a key difference between futures and forward contracts?',
    [
      'Futures gains and losses are settled daily through margin accounts.',
      'Forward contracts are traded on exchanges.',
      'Futures contracts are customized to each counterparty.',
    ], 'A',
    'Futures are standardized, exchange-traded and marked to market daily, with gains and losses settled through margin accounts. Forwards are customized OTC contracts, typically settled only at expiration.'),
  b(4, SWAP,
    'The discount factors for one and two years are 0.97 and 0.93. The fixed rate of a two-year interest rate swap with annual payments is closest to:',
    ['3.50%', '3.68%', '7.00%'], 'B',
    'The swap rate sets the present value of the fixed leg equal to that of the floating leg (equivalent to a par bond):\n\n$$s = \\frac{1 - DF_2}{DF_1 + DF_2} = \\frac{1 - 0.93}{0.97 + 0.93} = \\frac{0.07}{1.90} = 3.68\\%$$\n\n7.00% is the total discount over two years.'),
  b(5, OPT,
    'All else equal, an increase in the volatility of the underlying most likely:',
    [
      'increases the value of calls and decreases the value of puts.',
      'increases the value of both calls and puts.',
      'decreases the value of both calls and puts.',
    ], 'B',
    'An option holder benefits from large moves in one direction while the loss is limited to the premium. Higher volatility increases the chance of large favorable moves, so both calls and puts become more valuable.'),
  b(6, OPT,
    'A put option has a strike price of 50 and the underlying trades at 45. The put is:',
    ['out of the money, with zero intrinsic value.', 'at the money.', 'in the money, with an intrinsic value of 5.'], 'C',
    'A put gives the right to sell at the strike price. With the underlying at 45, selling at 50 is worth 5: the put is in the money with an intrinsic value of $\\max(0, K - S) = 5$. Its total price also includes time value.'),
])

// ---------------------------------------------------------------- Mock C
const c = questionFactory('dv', 'C')
export const derivativesMockC = mock(T, 'C', TITLE, [
  c(1, USES,
    'Which of the following is most likely a risk of using derivatives?',
    [
      'Lower transaction costs than trading the underlying.',
      'Counterparty credit risk, especially for non-cleared OTC contracts.',
      'The ability to take short positions easily.',
    ], 'B',
    'Derivatives have benefits (low cost, leverage, ease of shorting, risk transfer) and risks (leverage that amplifies losses, counterparty risk in non-cleared OTC trades, basis and liquidity risk). Lower costs and easy shorting are benefits.'),
  c(2, CARRY,
    'The no-arbitrage one-year forward price of an asset is 105, but a dealer quotes a forward price of 107. An arbitrageur would most likely:',
    [
      'buy the asset with borrowed funds and sell the forward, earning 2 at expiration.',
      'sell the asset short and buy the forward.',
      'do nothing, since forward prices cannot be arbitraged.',
    ], 'A',
    'The quoted forward is too high. A cash-and-carry arbitrage borrows to buy the asset today and sells it forward at 107. At expiration, the asset is delivered for 107 and the loan repaid for 105, locking in 2 with no risk.'),
  c(3, FWD,
    'A company buys a forward rate agreement on a notional of 10 million at an FRA rate of 4%, for a six-month period (actual/360, 180 days). At settlement, the six-month market reference rate is 5%. The payment received by the company, settled at the start of the period, is closest to:',
    ['48,780', '50,000', '51,250'], 'A',
    'The long FRA position receives the difference between the market rate and the FRA rate:\n\n$$\\frac{10{,}000{,}000 \\times (0.05 - 0.04) \\times \\frac{180}{360}}{1 + 0.05 \\times \\frac{180}{360}} = \\frac{50{,}000}{1.025} = 48{,}780$$\n\nThe 50,000 interest difference would be paid at the end of the period, so it is discounted when settled at the start.'),
  c(4, FUT,
    'When a commodity has a high convenience yield, its futures prices are most likely:',
    [
      'above the spot price (contango).',
      'below the spot price (backwardation).',
      'equal to the spot price.',
    ], 'B',
    'Convenience yield is a non-monetary benefit of holding the physical commodity (for example, avoiding shortages). It reduces the cost of carry; when it exceeds financing and storage costs, futures prices fall below spot prices, a situation called backwardation.'),
  c(5, OPT,
    'Exhibit 1 shows the profit at expiration of a long put. The maximum profit of the position is closest to:',
    ['3', '37', '40'], 'B',
    'The put has a strike of 40 and a premium of 3. The maximum payoff occurs if the underlying falls to zero: $40 - 0 = 40$, so the maximum profit is $40 - 3 = 37$. The maximum loss is the premium of 3.',
    [
      {
        kind: 'chart',
        type: 'line',
        title: 'Exhibit 1: Long put, profit at expiration',
        xLabel: 'Price of the underlying at expiration',
        yLabel: 'Profit',
        series: [{ name: 'Profit', points: [[0, 37], [40, -3], [60, -3]] }],
        hideDots: true,
      },
    ]),
  c(6, PCP,
    'According to put–call parity, a synthetic long call can be created by:',
    [
      'buying a put, buying the underlying and borrowing the present value of the strike price.',
      'selling a put and lending the present value of the strike price.',
      'buying a put and selling the underlying short.',
    ], 'A',
    'Put–call parity: $c_0 = p_0 + S_0 - \\dfrac{K}{(1 + r)^T}$. A long call is replicated by a long put, a long position in the underlying and a short risk-free bond (borrowing) with face value equal to the strike price.'),
])

// ---------------------------------------------------------------- Mock D
const d = questionFactory('dv', 'D')
export const derivativesMockD = mock(T, 'D', TITLE, [
  d(1, FEAT,
    'Which of the following derivatives is a contingent claim rather than a forward commitment?',
    ['An interest rate swap.', 'A futures contract.', 'An option.'], 'C',
    'A contingent claim gives one party the right, but not the obligation, to act (options, credit default swaps). Forwards, futures and swaps are forward commitments: both parties are obligated to perform.'),
  d(2, CARRY,
    'An equity index trades at 1,000. The risk-free rate is 4% per year and the future value of the dividends to be received over the next year is 20. The no-arbitrage one-year forward price is closest to:',
    ['1,020', '1,040', '1,060'], 'A',
    '$$F_0 = S_0(1 + r)^T - FV(\\text{benefits}) = 1{,}000 \\times 1.04 - 20 = 1{,}020$$\n\nDividends are a benefit of holding the index, which lowers the forward price. 1,040 ignores them.'),
  d(3, SWAP,
    'Unlike an interest rate swap, a currency swap most likely:',
    [
      'involves the exchange of notional principal amounts at the start and end of the contract.',
      'has payments in a single currency.',
      'always exchanges fixed rates for fixed rates in the same currency.',
    ], 'A',
    'In a currency swap, counterparties usually exchange notional amounts in two currencies at inception and re-exchange them at maturity, with interest payments in each currency in between. Interest rate swap notionals are not exchanged because they are in the same currency.'),
  d(4, OPT,
    'A stock trades at 60. The risk-free rate is 5% (annual compounding). The lower bound of a one-year European call with a strike price of 55 is closest to:',
    ['0.00', '5.00', '7.62'], 'C',
    '$$c_0 \\geq \\max\\left(0, S_0 - \\frac{K}{(1 + r)^T}\\right) = 60 - \\frac{55}{1.05} = 60 - 52.38 = 7.62$$\n\n5.00 is the intrinsic value, which ignores the time value of money on the strike payment.'),
  d(5, BINO,
    'In a one-period binomial model, a stock trading at 50 will be worth 60 or 40 next period. A call with a strike of 50 will be worth 10 or 0. The hedge ratio (number of shares per call to create a riskless portfolio) is closest to:',
    ['0.20', '0.50', '1.00'], 'B',
    '$$h = \\frac{c^+ - c^-}{S^+ - S^-} = \\frac{10 - 0}{60 - 40} = 0.50$$\n\nBuying 0.5 shares for each call sold creates a portfolio worth the same in both states, which must earn the risk-free rate.'),
  d(6, USES,
    'A company has issued a fixed-rate bond and wants to convert its interest payments to floating rate. It should most likely enter into an interest rate swap in which it:',
    ['pays fixed and receives floating.', 'receives fixed and pays floating.', 'pays floating and receives floating.'], 'B',
    'Receiving fixed in the swap offsets the fixed coupons the company pays on its bond, and paying floating leaves it with a net floating-rate obligation. A company with floating-rate debt that wants fixed payments would do the opposite.'),
])
