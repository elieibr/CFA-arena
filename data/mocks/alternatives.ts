import { mock, questionFactory } from './helpers'

// Questions originales CharterPath, Alternative Investments, mocks A à D.

const T = 'alternative-investments'
const TITLE = 'Alternative Investments'

const FEAT = 'Alternative Investment Features, Methods, and Structures'
const PERF = 'Alternative Investment Performance and Returns'
const PRIV = 'Investments in Private Capital: Equity and Debt'
const RE = 'Real Estate and Infrastructure'
const NAT = 'Natural Resources'
const HF = 'Hedge Funds'
const DIGI = 'Introduction to Digital Assets'

// ---------------------------------------------------------------- Mock A
const a = questionFactory('alt', 'A')
export const alternativesMockA = mock(T, 'A', TITLE, [
  a(1, FEAT,
    'In a typical private equity limited partnership, the general partner most likely:',
    [
      'provides most of the capital and has limited liability.',
      'manages the fund and receives a management fee and carried interest.',
      'has no decision-making authority over investments.',
    ], 'B',
    'The general partner manages the fund, makes investment decisions and has unlimited liability. It earns a management fee (on committed or invested capital) and carried interest, a share of profits. Limited partners provide most of the capital and have limited liability.'),
  a(2, PERF,
    'A hedge fund starts the year with 100 million and ends it with 120 million before fees. It charges a 2% management fee on year-end assets and a 20% incentive fee calculated net of the management fee, with no hurdle rate. The investor\'s net return is closest to:',
    ['13.60%', '14.08%', '16.00%'], 'B',
    'Management fee $= 2\\% \\times 120 = 2.4$ million. Incentive fee $= 20\\% \\times (120 - 100 - 2.4) = 3.52$ million. Total fees $= 5.92$ million.\n\n$$\\text{Net return} = \\frac{120 - 5.92 - 100}{100} = 14.08\\%$$\n\n16.00% applies the incentive fee to the gross gain without deducting the management fee first.'),
  a(3, PRIV,
    'Which exit route for a private equity investment most likely involves selling the portfolio company to another private equity firm?',
    ['An initial public offering.', 'A secondary buyout.', 'A recapitalization.'], 'B',
    'In a secondary buyout, the portfolio company is sold to another private equity fund. Other exits include IPOs, trade sales to strategic buyers, recapitalizations (which return cash without a full exit) and write-offs.'),
  a(4, DIGI,
    'A permissionless blockchain is best described as a distributed ledger in which:',
    [
      'any participant can join the network and validate transactions.',
      'a central authority approves every participant.',
      'transactions can be changed by any participant at any time.',
    ], 'A',
    'In a permissionless (open) network, anyone can participate and validate transactions, and records are effectively immutable once confirmed. Permissioned networks restrict participation to approved members.'),
])

// ---------------------------------------------------------------- Mock B
const b = questionFactory('alt', 'B')
export const alternativesMockB = mock(T, 'B', TITLE, [
  b(1, RE,
    'An office building is expected to generate net operating income of 1.2 million next year. Comparable properties trade at a capitalization rate of 6%. The estimated value of the building is closest to:',
    ['7.2 million', '18.9 million', '20.0 million'], 'C',
    'Using the direct capitalization method:\n\n$$V = \\frac{NOI}{\\text{cap rate}} = \\frac{1.2}{0.06} = 20.0 \\text{ million}$$\n\n7.2 million multiplies instead of dividing.'),
  b(2, HF,
    'A high-water mark provision in a hedge fund most likely ensures that:',
    [
      'the manager earns an incentive fee only on gains above the fund\'s previous highest value.',
      'investors can redeem their shares at any time.',
      'the manager earns a management fee only when returns are positive.',
    ], 'A',
    'With a high-water mark, the manager must recover past losses before earning an incentive fee again, so investors do not pay twice for the same performance. It does not affect the management fee or redemption terms.'),
  b(3, NAT,
    'When a commodity futures market is in backwardation, a long investor who rolls expiring contracts into longer-dated contracts most likely earns:',
    ['a negative roll yield.', 'a positive roll yield.', 'no roll yield.'], 'B',
    'In backwardation, longer-dated futures are cheaper than near-dated ones. Rolling means selling the expiring (higher-priced) contract and buying the next (lower-priced) one, which produces a positive roll yield. Contango produces a negative roll yield.'),
  b(4, PERF,
    'Returns of real estate or private equity funds based on appraisals rather than market prices most likely:',
    [
      'overstate volatility and correlation with public markets.',
      'understate volatility and correlation with public markets.',
      'accurately reflect the risk of the investments.',
    ], 'B',
    'Appraisals are infrequent and anchored on past values, which smooths reported returns. As a result, volatility and correlations with other assets are understated, making the assets look more attractive for diversification than they are.'),
])

// ---------------------------------------------------------------- Mock C
const c = questionFactory('alt', 'C')
export const alternativesMockC = mock(T, 'C', TITLE, [
  c(1, PRIV,
    'Mezzanine debt in a leveraged buyout is most likely:',
    [
      'senior secured debt with the lowest yield in the capital structure.',
      'subordinated debt that often includes an equity component such as warrants.',
      'common equity held by management.',
    ], 'B',
    'Mezzanine financing ranks between senior debt and equity. It is subordinated, so it pays a higher yield, and it often includes warrants or conversion rights (an "equity kicker") to compensate for its risk.'),
  c(2, RE,
    'An investment in an infrastructure asset that has not yet been built is best described as a:',
    ['brownfield investment.', 'greenfield investment.', 'secondary investment.'], 'B',
    'Greenfield investments finance assets to be constructed, so they carry construction and ramp-up risk. Brownfield investments involve existing assets with an operating history and more predictable cash flows.'),
  c(3, HF,
    'A hedge fund that buys undervalued stocks and sells overvalued stocks in equal amounts to keep a beta close to zero most likely follows an:',
    ['equity market-neutral strategy.', 'event-driven strategy.', 'global macro strategy.'], 'A',
    'An equity market-neutral strategy aims to profit from security selection while neutralizing exposure to the overall market (net beta near zero). Event-driven strategies focus on corporate events, and global macro strategies on economy-wide trends.'),
  c(4, PERF,
    'A hedge fund has a high-water mark of 110 million. It starts the year at 105 million and ends at 118 million before fees. It charges a 1% management fee on beginning assets and a 20% incentive fee on gains above the high-water mark, calculated independently of the management fee. Total fees for the year are closest to:',
    ['1.60 million', '2.65 million', '3.65 million'], 'B',
    'Management fee $= 1\\% \\times 105 = 1.05$ million. The incentive fee applies only to the value above the high-water mark: $20\\% \\times (118 - 110) = 1.60$ million. Total $= 2.65$ million.\n\n3.65 million would charge the incentive fee on the whole gain from 105, ignoring the high-water mark.'),
])

// ---------------------------------------------------------------- Mock D
const d = questionFactory('alt', 'D')
export const alternativesMockD = mock(T, 'D', TITLE, [
  d(1, FEAT,
    'Compared with investing through a fund, co-investing alongside a private equity fund most likely gives the investor:',
    [
      'lower fees and more control over the selection of individual deals.',
      'higher fees and no information on the investments.',
      'a fully diversified portfolio with no additional due diligence.',
    ], 'A',
    'Co-investors invest directly in a deal alongside the fund, often with reduced or no fees and the ability to select deals. In exchange, they must do more due diligence and accept a more concentrated exposure.'),
  d(2, RE,
    'Compared with direct ownership of commercial property, investing in real estate investment trusts (REITs) most likely offers:',
    ['lower liquidity.', 'greater liquidity and smaller minimum investments.', 'more control over property management.'], 'B',
    'REITs are traded on exchanges, so they are more liquid and accessible with small amounts. Direct ownership offers control and potential tax benefits but requires large capital, active management and is illiquid.'),
  d(3, NAT,
    'An advantage of timberland over farmland as an investment is most likely that:',
    [
      'trees can continue to grow if the harvest is delayed when prices are low.',
      'timberland produces income every year.',
      'timberland returns do not depend on commodity prices.',
    ], 'A',
    'Timber keeps growing and gaining value while it waits, so the owner can delay harvesting until prices improve, a valuable form of flexibility. Farm crops must be harvested when ready, regardless of prices.'),
  d(4, DIGI,
    'A stablecoin is best described as a digital asset that:',
    [
      'aims to maintain a stable value by being pegged to a reference asset such as a fiat currency.',
      'pays a fixed interest rate guaranteed by a central bank.',
      'has no link to any external asset.',
    ], 'A',
    'Stablecoins aim to keep a stable value, usually by being backed by or pegged to a fiat currency or other assets. Unlike central bank digital currencies, they are issued by private entities, and their stability depends on the quality of their reserves.'),
])
