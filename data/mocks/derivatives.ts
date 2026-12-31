import { mock, questionFactory } from './helpers'
// Questions 7 to 10 of each mock: adapted from the FinQuiz CFA Level I Mock Exams (June 2016), used with permission; answers recomputed and checked against the 2027 curriculum.

// Questions originales CharterPath, Derivatives, mocks A à D.

const T = 'derivatives'
const TITLE = 'Derivatives and Risk Management'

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
  a(7, INSTR,
    'In contrast to an interest rate option, a forward rate agreement (FRA) most likely:',
    [
      'commits both counterparties to settle at expiration.',
      'gives the buyer the right, but not the obligation, to receive a fixed rate.',
      'is a contract that has no interest rate as its underlying.',
    ], 'A',
    'An FRA is a forward commitment: both parties are obliged to settle at expiration, and the settlement can be a gain or a loss for either of them. The buyer of an interest rate option has a right, not an obligation, and pays a premium for it. Both instruments have an interest rate as their underlying, so that is not a difference.'),
  a(8, SWAP,
    'In terms of equivalence, an interest rate swap is most similar to a series of:',
    [
      'futures contracts expiring on the swap payment dates.',
      'forward contracts expiring on the swap payment dates.',
      'options expiring on the swap payment dates, with exercise prices equal to the swap rate.',
    ], 'B',
    'A swap can be viewed as a series of forward contracts, each settling on one of the swap payment dates. Options would give one side a right rather than an obligation, and futures are standardized exchange-traded contracts that are marked to market daily.'),
  a(9, INSTR,
    'An analyst evaluates a protective put on a stock, using the data in Exhibit 1. The value of the strategy (stock plus put) at expiration of the put is closest to:',
    [
      '49',
      '50',
      '58',
    ], 'B',
    'At expiration the stock is worth 49 and the put (exercise price 50) is worth $\\max(0, 50 - 49) = 1$, so the strategy is worth 49 + 1 = 50. A protective put is never worth less than its exercise price at expiration:\n\n$$V_T = S_T + \\max(0, X - S_T)$$\n\nThe premium affects the profit (50 − 58 − 6 = −14), not the value. 49 ignores the put, and 58 is the initial stock price.',
    [
      {
        kind: 'table',
        title: 'Exhibit 1: Protective put on a stock',
        columns: ['Item', 'Value'],
        rows: [
          ['Exercise price of the put', 50],
          ['Put premium', 6],
          ['Stock price at initiation', 58],
          ['Stock price at expiration', 49],
        ],
        align: ['left', 'right'],
      },
    ]),
  a(10, OPT,
    'An American put option on a bond has an exercise price of 0.90 per 1 of par and expires in 80 days. The bond currently trades at 1.20 per 1 of par and makes no payments during the life of the option. The risk-free rate is 3.5%. The highest and lowest possible values of the put (per 1 of par) are closest to:',
    [
      'highest 0.90; lowest 0.00',
      'highest 0.89; lowest 0.00',
      'highest 1.20; lowest 0.00',
    ], 'A',
    'The holder of an American put can exercise at any time and receive the exercise price, so the put can never be worth more than $X = 0.90$. (A European put is capped at the present value of the strike, about 0.89.) The lower bound is $\\max(0, X - S_0) = \\max(0, 0.90 - 1.20) = 0$, because an option cannot have a negative value. 1.20 is the cap for a call, which cannot be worth more than the underlying.'),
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
  b(7, FEAT,
    'Exchange-listed and over-the-counter options most likely differ in terms of:',
    [
      'the moneyness of the options.',
      'the credit risk faced by the option buyer.',
      'the premium paid relative to the exercise price.',
    ], 'B',
    'A clearinghouse stands between the buyers and sellers of exchange-listed options and guarantees performance, so the buyer is largely protected against default by the writer. In the over-the-counter market the option buyer bears the credit risk of the counterparty, because the writer may fail to pay if the option is exercised. Moneyness and the size of the premium depend on the underlying, the strike price and the other pricing factors in both markets.'),
  b(8, PCP,
    'A three-month European call option with an exercise price of 55 trades at 8. The underlying trades at 60 and the risk-free rate is 4.30% (annual compounding). Assuming put–call parity holds, the price of a three-month European put option with the same exercise price is closest to:',
    [
      '2.42',
      '3.00',
      '13.58',
    ], 'A',
    'Put–call parity: $S_0 + p_0 = c_0 + \\dfrac{X}{(1 + r)^T}$, so:\n\n$$p_0 = c_0 + \\frac{X}{(1 + r)^T} - S_0 = 8 + \\frac{55}{1.043^{0.25}} - 60 = 8 + 54.42 - 60 = 2.42$$\n\n3.00 ignores the discounting of the exercise price, and 13.58 adds the underlying price instead of subtracting it.'),
  b(9, USES,
    'The chief executive of an oil producer wants to hedge the price of 1 million liters of oil that the company will produce in 234 days. She wants a near-perfect hedge with minimal upfront investment. The most appropriate instrument is:',
    [
      'a short position in standardized futures contracts.',
      'put options on oil.',
      'a short forward contract tailored to the 234-day horizon.',
    ], 'C',
    'A forward contract can be customized to the exact quantity and the 234-day maturity, and it requires no premium, so it gives a near-perfect hedge with minimal upfront cost. Futures have standardized sizes and expiration dates, which leaves some basis risk, and put options require a premium to be paid up front.'),
  b(10, INSTR,
    'An investor buys an asset for 22.50 and writes a call option on it with an exercise price of 31.55 for a premium of 7.66. The maximum profit per unit of this covered call position is closest to:',
    [
      '14.84',
      '16.71',
      '30.16',
    ], 'B',
    'The call caps the gain on the asset at the exercise price. The maximum profit is reached when the asset price is at or above 31.55:\n\n$$\\text{Maximum profit} = (X - S_0) + c_0 = (31.55 - 22.50) + 7.66 = 16.71$$\n\n14.84 (22.50 − 7.66) is the breakeven price, not a profit, and 30.16 adds the premium to the cost of the asset.'),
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
  c(7, FWD,
    'An off-market forward contract is most likely a forward contract that:',
    [
      'has a nonzero value at initiation.',
      'is traded outside regular market hours.',
      'is entered into to offset an existing forward position.',
    ], 'A',
    'A forward contract normally has zero value at initiation because the forward price is set so that neither party pays anything. An off-market forward is set at a price that differs from the market forward price, so it has a nonzero value at initiation and one party compensates the other (for example with an upfront payment). Offsetting an existing position with a new forward is a different transaction.'),
  c(8, PCP,
    'Which combination of positions creates a synthetic long position in a risk-free bond that pays the exercise price at expiration?',
    [
      'A long put, a long position in the underlying and a short call.',
      'A long call, a long position in the underlying and a short put.',
      'A short put, a short position in the underlying and a long call.',
    ], 'A',
    'Rearranging put–call parity gives $\\dfrac{X}{(1 + r)^T} = p_0 + S_0 - c_0$. Holding the underlying and a put and writing a call pays exactly $X$ at expiration: if $S_T > X$ the gain on the underlying is offset by the loss on the call, and if $S_T < X$ the put pays $X - S_T$. The third combination is the mirror image: it creates a synthetic short position in the bond, equivalent to borrowing.'),
  c(9, INSTR,
    'An investor buys 100 shares at 65 per share and one put option on 100 shares with an exercise price of 55, paying a premium of 2 per share. At expiration the shares trade at 58 and the investor sells them. The net profit of the position is closest to:',
    [
      '−1,200',
      '−900',
      '−700',
    ], 'B',
    'The put expires worthless because the share price (58) is above the exercise price (55).\n\nLoss on the shares: $(58 - 65) \\times 100 = -700$. Premium paid: $2 \\times 100 = 200$.\n\nNet profit $= -700 - 200 = -900$. −700 ignores the premium, and −1,200 is the maximum possible loss, reached only if the shares end at or below 55.'),
  c(10, CARRY,
    'The present value of a commodity\'s storage costs is greater than the present value of its convenience yield. Compared with the spot price compounded at the risk-free rate, the commodity\'s forward price is most likely:',
    [
      'higher.',
      'the same.',
      'lower.',
    ], 'A',
    'The forward price reflects the cost of carry:\n\n$$F_0 = \\left(S_0 + PV(\\text{storage costs}) - PV(\\text{convenience yield})\\right)(1 + r)^T$$\n\nWhen storage costs exceed the convenience yield, the net cost of carrying the commodity (beyond interest) is positive, so the forward price is above $S_0(1 + r)^T$. For example, with $S_0 = 100$, $r = 5\\%$, $T = 1$, storage costs of 4 and a convenience yield of 1 (present values), $F_0 = 103 \\times 1.05 = 108.15$, against 105 for the compounded spot price.'),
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
  d(7, PCP,
    'European calls and puts with an exercise price of 65 expire in 150 days. The underlying trades at 68 and makes no payments during the life of the options. The risk-free rate is 4.0% (annual compounding). The call trades at 7 and the put at 6. Based on put–call parity, the call option is most likely:',
    [
      'overpriced.',
      'underpriced.',
      'fairly priced.',
    ], 'B',
    'Put–call parity implies a synthetic call value of:\n\n$$c_0 = p_0 + S_0 - \\frac{X}{(1 + r)^T} = 6 + 68 - \\frac{65}{1.04^{150/365}} = 6 + 68 - 63.96 = 10.04$$\n\nThe call trades at 7, below its parity value of 10.04, so it is underpriced. An arbitrageur would buy the call and sell the synthetic call (sell the put, sell the underlying short and invest the present value of the exercise price).'),
  d(8, FWD,
    'A company with a floating-rate bank loan wants to protect itself against rising interest rates and enters into a forward rate agreement (FRA) at a rate of 6.50%. At expiration the reference rate is 7.35%. The company most likely took the:',
    [
      'long position and receives a payment at settlement.',
      'short position and makes a payment at settlement.',
      'short position and receives a payment at settlement.',
    ], 'A',
    'The long side of an FRA pays the fixed FRA rate and receives the reference rate, so it gains when interest rates rise. That gain offsets the higher interest the company pays on its floating-rate loan. Here the reference rate (7.35%) is above the FRA rate (6.50%), so the long position receives a payment at settlement. The short side loses when rates rise.'),
  d(9, OPT,
    'An investor pays 0.08 for a three-month call option with an exercise price of 1.32. The underlying currently trades at 1.35. Is the option in the money, and what is the breakeven price of the underlying at expiration?',
    [
      'No; 1.27',
      'Yes; 1.40',
      'Yes; 1.43',
    ], 'B',
    'The underlying (1.35) is above the exercise price (1.32), so the call is in the money, with an intrinsic value of 0.03. The buyer breaks even when the payoff equals the premium: $S_T = X + c_0 = 1.32 + 0.08 = 1.40$. 1.43 adds the premium to the current price instead of the exercise price, and 1.27 subtracts it.'),
  d(10, INSTR,
    'An investor sells a put option with an exercise price of 34 for a premium of 4 when the underlying trades at 36. At expiration the underlying trades at 37. The profit of the option seller is closest to:',
    [
      '0',
      '4',
      '7',
    ], 'B',
    'The put expires worthless because the underlying (37) is above the exercise price (34), so the seller pays nothing: $-\\max(0, X - S_T) = 0$. The seller keeps the premium:\n\n$$\\text{Profit} = p_0 - \\max(0, X - S_T) = 4$$\n\nThis is also the maximum profit of a short put. 7 wrongly adds the 3 by which the put is out of the money.'),
])
