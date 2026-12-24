# Design the full UI for Masroofy (مصروفي), a personal money tracker

Design a complete, clickable, high-fidelity mobile app. It will be built with React Native and Expo for iPhone and Android, so the design must be complete enough for a developer to build from without guessing.

## 1. The product

Masroofy helps one person see where every pound goes, what they own in total, and whether they are on track to buy the things they are saving for. It is private and works offline. Data stays on the phone, so there is no sign-up, login or profile.

The people using it are in Egypt: a tech-savvy adult on an iPhone, and a parent on a mid-range Android phone who needs clear labels and comfortable text sizes. Both use the same interface. It is opened many times a day for a few seconds, so **adding an expense must be the fastest thing in the app**.

The main currency is the Egyptian pound (EGP) by default and can be changed.

## 2. Design direction

Premium, calm and native. It should feel as if Apple had made a money app: content first, generous space, precise typography, and very little decoration. Follow Apple's Human Interface Guidelines for structure and behaviour, but give Masroofy its own identity. Do not copy the screens, icons or artwork of Apple Wallet or any other app.

- **Hierarchy comes from type size, weight and spacing,** not from boxes, borders and shadows.
- **The money figure is the hero.** On each main screen, one number clearly dominates.
- Use iOS patterns: large titles that collapse on scroll, inset grouped lists, sheets with a grabber, segmented controls, swipe actions, context menus, pull-down menus.
- **Translucent glass is only for the floating navigation layer** (tab bar, top bar buttons, add button). Never put glass on cards, lists or other content. Use it sparingly.
- Motion is quick and physical. Sheets follow the finger and numbers roll gently when they change. Describe a reduced-motion alternative.

Avoid: gradient hero cards, purple-blue fintech gradients, neon on black, 3D coins or illustrations of money, emoji as icons, a card around every element, tiny grey text, and marketing copy inside the app.

### Color tokens

Define these as named tokens with a light and a dark value, and use only tokens in the screens. You may refine a value if it looks better, but keep text contrast at 4.5:1 or higher.

| Token | Light | Dark | Use |
|---|---|---|---|
| background | #F2F2F7 | #000000 | Screen background |
| surface | #FFFFFF | #1C1C1E | Grouped lists, cards |
| surfaceRaised | #FFFFFF | #2C2C2E | Sheets, menus |
| textPrimary | #111114 | #F5F5F7 | Main text and amounts |
| textSecondary | #5F5F66 | #A1A1A8 | Supporting text |
| accent | #0B6B75 | #5CC8D4 | Brand, primary actions, selection |
| income | #1E7A3C | #5BD17F | Money in only |
| danger | #C4281C | #FF7A72 | Over budget, overdue, delete |
| warning | #9A5200 | #FFB340 | Close to a limit |
| gold | #8A6100 | #E3B84B | Gold holdings only |

- **Expenses use textPrimary, not red.** Spending is normal, and red is kept for problems.
- Never rely on color alone. Pair it with a sign, icon or label.
- Give each spending category its own muted color plus an icon. The colors must be easy to tell apart in both modes.
- Dark mode is designed deliberately, not simply inverted.

### Typography

- The real app uses each phone's own system font. In these mockups use **Inter** for English and **IBM Plex Sans Arabic** for Arabic as stand-ins. Do not embed or export Apple's San Francisco font.
- Follow the iOS text scale: large title 34, title 28/22/20, headline 17 semibold, body 17, subheadline 15, footnote 13, caption 12. Nothing smaller than 11.
- Amounts use tabular figures so columns line up. Show piasters smaller and lighter than pounds.
- Layouts must survive larger text settings: rows grow taller and wrap, and amounts are never cut off.

### Icons

Use one open-source outline set, **Lucide**, everywhere. Do not use Apple's SF Symbols, because the same icons must ship on Android.

### Spacing and shape

Use a 4-point grid, 16-point side margins on phones up to 402 wide and 20 on larger ones. Corners are continuous and consistent by component size. Touch targets are at least 44 × 44 on iOS and 48 × 48 on Android.

## 3. One design that fits every phone

The layout and identity are the same on iPhone and Android. What changes:

| | iPhone | Android |
|---|---|---|
| Navigation surfaces | Translucent glass | Solid or lightly tinted surface with a hairline edge, no blur needed |
| Going back | Edge swipe and back chevron | System back gesture or button, plus back arrow |
| Bottom area | Clears the home indicator | Clears the gesture bar **and** the taller 3-button navigation bar |
| Date pickers, permission prompts, share sheet | System version | System version |

**Safe area rules (important):**
- Backgrounds and scrolling content run edge to edge, behind the status and navigation bars.
- Text, buttons and other controls always stay inside the safe area: clear of the Dynamic Island, notch, punch-hole camera, rounded corners and home indicator.
- Never place content beside the Dynamic Island or camera, and never design around one fixed cutout position. Top and bottom spacing comes from the device.
- The last list item can always scroll clear of the tab bar and add button.
- The keyboard never covers the active field or the save button.

Design for portrait phones from 360 to 440 points wide. Main frame: **iPhone, 402 × 874, Dynamic Island**.

## 4. Languages, direction and theme

- **English and Arabic are equal.** The app follows the phone's language, and the user can override it.
- Arabic is fully right-to-left: navigation, lists, progress bars, back arrows and swipe directions mirror. Do not mirror numbers, the clock icon, checkmarks or logos.
- For time-based charts, Arabic runs right to left, with the earliest date on the right.
- Arabic text needs more line height. Never apply letter spacing or italics to it.
- Use Western digits (1,250.00) in both languages by default. A setting offers Arabic-Indic digits (١٬٢٥٠٫٠٠).
- Currency format: `EGP 1,250.00` in English and `1,250.00 ج.م` in Arabic. Expenses are `−`, income is `+`, transfers have no sign.
- Weeks start on Saturday by default.
- **Light and dark follow the phone,** and the user can choose System, Light or Dark.

Use natural Arabic, not word-for-word translation. Key terms:

| English | Arabic | English | Arabic |
|---|---|---|---|
| Home | الرئيسية | Total money | إجمالي أموالي |
| Activity | المعاملات | Accounts | الحسابات |
| Plan | الخطط | Savings goals | أهداف الادخار |
| Reports | التقارير | Budgets | الميزانيات |
| Expense | مصروف | Left this month | المتبقي هذا الشهر |
| Income | دخل | Savings certificate | شهادة ادخار |
| Transfer | تحويل | Workmanship fee | المصنعية |
| Exchange | تبديل عملة | Last updated | آخر تحديث |

## 5. Navigation

A floating bottom tab bar has four tabs: **Home, Activity, Plan, Reports**. A separate round **Add** button sits beside the tab bar at the trailing side. It is an action, so it is visually distinct and not a fifth tab. Tab bar and button both stay reachable with one thumb.

Settings opens from a gear button at the top of Home. Accounts open from the total on Home.

## 6. Screens

### A. First launch
1. **Welcome:** name, one line on what the app does, "Your data stays on this phone", and Continue.
2. **Main currency:** EGP preselected, searchable list.
3. **What do you have now?** Add starting balances for cash, bank, foreign currency and gold. Each is optional, and Skip is available.

### B. Home
4. **Home,** in this order:
   - **Total money** as the hero number, with a hide/show amounts button and the change since last month
   - **This month:** spent, income and what is left, as one clear visual
   - **Accounts:** a compact list with balances and "See all"
   - **Needs attention:** at most two items, such as a budget over its limit or a bill due soon. The section disappears when there is nothing to show.
   - **Recent activity:** the last five transactions
5. **Home with amounts hidden**
6. **Home, first day:** no transactions yet, with one clear next step

### C. Adding a transaction (design this with the most care)
A tall sheet. A segmented control at the top switches between Expense, Income, Transfer and Exchange. It opens on Expense with the keypad ready.

7. **Add expense:** large amount, then category, then account. **Only amount, category and account are required.** Account defaults to the last one used, and date defaults to now. Show the most-used categories as one-tap choices, so a normal expense takes three steps: amount, category, Save.
8. **More details, expanded:** date and time, place, note, tags, receipt photo, repeat. All are optional and collapsed by default.
9. **Category picker** with subcategories and search
10. **Add income:** amount, source (salary, bank interest, freelance, gift, other), account, optional repeat
11. **Transfer:** from account, to account, amount, optional fee
12. **Exchange:** give and receive amounts in two currencies, the rate, and buying or selling gold by grams and karat
13. **Saved confirmation:** a brief, quiet message with Undo
14. **Validation error,** such as a missing amount

### D. Activity
15. **Activity:** grouped by day, each day showing its spending total. Transfers never count as spending. Search and filter at the top, swipe to edit or delete.
16. **Filters sheet:** type, account, category, date range, amount range
17. **Search results,** and the **no results** state
18. **Transaction detail:** all fields, receipt photo, edit, duplicate, delete with confirmation

### E. Accounts
19. **All accounts,** grouped: Cash and bank, Foreign currency, Gold, Savings certificates, Cards and debts. Each shows its own currency and its value in EGP.
20. **Account detail:** balance, balance history, its transactions, and **Adjust balance** to match reality
21. **Gold detail:** grams, karat, price per gram, current value, amount paid including workmanship fee, and real gain or loss
22. **Savings certificate detail:** principal, rate, payout day, next payout, maturity date
23. **Add account:** choose a type, then a form for that type
24. **Prices:** currency and gold prices, last updated time, and a manual price option for local shop prices. Include the **offline** state: "Prices from yesterday".

### F. Plan
25. **Plan overview:** savings goals, budgets, and upcoming bills and income
26. **Goal detail:** progress, amount left, needed per month, expected finish date, contributions
27. **Create goal:** name, target amount or gold grams, target date, and a live "Save EGP 3,000 a month" result
28. **Budgets:** per category, with on-track, close and over states
29. **Recurring items:** salary, interest, bills and subscriptions, with next dates

### G. Reports
30. **Reports overview:** month switcher, spending by category, and income against spending over six months
31. **Category detail:** trend over time, top places, transactions
32. **When and where:** spending by weekday and by place
33. **Total money over time**
34. **Not enough data yet** state

Charts are simple and honest: labelled directly, starting at zero for bars, with a tap to see exact values. Use horizontal bars for categories, not a pie chart. Every chart has one plain sentence above it that states the finding.

### H. Settings and system
35. **Settings:** main currency, language, appearance, digits, first day of week, categories, prices, app lock, hide amounts on opening, reminders, backup and restore, about
36. **Backup and restore:** export, import, last backup date, and a clear warning before replacing data
37. **App lock:** Face ID on iPhone, fingerprint on Android, with a fallback
38. **App icon:** one simple, original mark that is readable at small size, in light and dark versions

## 7. Sample data

Use exactly this data everywhere, so every total agrees across screens. All rates are made-up samples. Do not use real company or bank names. Today is Thursday, 24 December 2026.

**Accounts, total EGP 299,000.00**

| Account | Own value | In EGP |
|---|---|---|
| Cash | EGP 3,450.00 | 3,450.00 |
| Bank account | EGP 48,200.00 | 48,200.00 |
| Mobile wallet | EGP 1,350.00 | 1,350.00 |
| US dollars | USD 600.00 at 54.00 | 32,400.00 |
| Gold, 21K | 20 g at 5,800.00 per gram | 116,000.00 |
| Savings certificate | 18% a year, paid monthly, matures 1 Mar 2028 | 100,000.00 |
| Credit card | owed | −2,400.00 |

Gold was bought for EGP 104,000.00 including workmanship, so the gain is EGP 12,000.00.

**December so far:** income 33,500.00 (salary 32,000.00 and certificate interest 1,500.00), spent 18,240.00, left 15,260.00.

| Category | Spent | Budget |
|---|---|---|
| Food | 5,640.00 | 6,500.00 (close) |
| Bills | 3,200.00 | none |
| Family | 2,500.00 | none |
| Shopping | 2,450.00 | 2,000.00 (over by 450.00) |
| Transport | 2,150.00 | 3,000.00 (on track) |
| Entertainment | 1,200.00 | none |
| Health | 1,100.00 | none |

**Recent activity**
- Today, spent 625.00: Supermarket −485.00 (Food, Bank account) · Ride −75.00 (Transport, Mobile wallet) · Coffee −65.00 (Food, Cash)
- Yesterday, spent 390.00: Lunch −210.00 (Food, Cash) · Pharmacy −180.00 (Health, Cash) · Cash withdrawal 2,000.00 (transfer, Bank account to Cash)

**Goals**
- New laptop: 27,000.00 of 45,000.00 (60%), due 30 June 2027, EGP 3,000.00 a month needed
- Gold, 21K: 4 g of 10 g (40%), 34,800.00 left at today's price

**Coming up:** Internet bill 450.00 on 28 December · Salary 32,000.00 on 1 January

## 8. What to deliver

Work in this order, so the system is settled before the screens are multiplied:

1. **Foundations:** color tokens in both modes, type scale in both languages, spacing, corners, icons.
2. **Components, with every state:** buttons, tab bar, add button, top bar, list rows, transaction row, account row, amount display, keypad, category chip, segmented control, inputs, sheet, progress bar, chart styles, message with Undo, empty state. Show default, pressed, disabled and error where they apply.
3. **All screens in section 6,** in English, light mode, on the 402 × 874 iPhone frame.
4. **Dark mode** for screens 4, 7, 15, 21, 25 and 30.
5. **Arabic right-to-left** for screens 4, 7, 15, 25, 30 and 35. Show 4 and 7 in dark mode too.
6. **Device check** for Home (4) and Add expense (7) on:
   - Small iPhone without a notch, 375 × 667
   - iPhone with a notch, 390 × 844
   - Large iPhone with Dynamic Island, 440 × 956
   - Android with a centered punch-hole camera and gesture bar, 360 × 800
   - Android with a corner punch-hole camera and 3-button navigation, 412 × 915
7. **Large text check** for screens 4 and 7 on the 360 × 800 Android frame.
8. **Clickable flows:** first launch to Home; Home to Add expense to saved; Home to Accounts to Gold detail; Plan to Goal detail.

Name every artboard as `number – screen – language – theme – device`, for example `07 – Add expense – EN – Light – iPhone 402`. Reuse the same named components everywhere. Add a short note on an artboard where behaviour is not obvious.

If this is too much for one pass, finish as many complete steps as you can in the order above, tell me exactly which steps remain, and continue when I say "continue". Do not shorten or simplify later screens to fit.

## 9. Check before you finish

- Every total matches the sample data on every screen.
- Nothing important sits under a cutout, rounded corner, tab bar, keyboard or navigation bar on any frame.
- Text contrast is at least 4.5:1 in light and dark.
- Arabic screens are truly mirrored and nothing is cut off.
- An expense can be added in three steps.
- Nothing depends on effects that only work in a browser, such as hover.
