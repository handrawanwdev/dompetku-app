# Graph Report - Dompetku  (2026-12-11)

## Corpus Check
- 180 files · ~211,219 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 1186 nodes · 4446 edges · 61 communities (57 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `091840f3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- InvestmentFormScreen.tsx
- AllocationService.ts
- prd-phase-3-local-financial-ai-assistant.md
- ParametersScreen.tsx
- PhysicalAssetFormScreen.tsx
- theme/index.ts
- DataScreen.tsx
- GoalFormScreen.tsx
- expo
- BirthdaySurprise.tsx
- useDashboardData.ts
- Text
- ActivityScreen.tsx
- Button
- RootNavigator.tsx
- BirthdayLetter.tsx
- ReminderListScreen.tsx
- dependencies
- Project Context — Dompetku
- 9. Modules
- freedomLevel.ts
- ProfileScreen.tsx
- DiagnosisScreen.tsx
- dompetku-prd.md
- package.json
- WalletScreen.tsx
- FlashText
- App.tsx
- Build Lokal — Android SDK Required
- AppLockGate.tsx
- tsconfig.json
- Cake.tsx
- 5. Technology Stack
- Confetti.tsx
- InvestmentSuccessAnimation.tsx
- 11. Data Models
- 12. Financial Calculations
- DebtFormScreen.tsx
- ExpenseFormScreen.tsx
- 10. Dashboard Widgets
- RADIUS
- COLORS
- DebtReminderBackgroundTask.ts
- Income Module
- Settings Module
- CategoryFormScreen.tsx
- 15. Future Roadmap
- 2. Objectives
- AGENTS.md
- MoneyDropAnimation.tsx
- AppProviders.tsx
- CashflowScreen.tsx
- react-native
- ErrorBoundary.tsx
- common/index.ts
- scripts
- birthday.ts
- react
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `react` - 107 edges
2. `Text()` - 104 edges
3. `COLORS` - 96 edges
4. `react-native` - 88 edges
5. `FONTS` - 75 edges
6. `SPACING` - 73 edges
7. `formatCurrency()` - 71 edges
8. `RADIUS` - 69 edges
9. `@expo/vector-icons` - 56 edges
10. `FlashText()` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Realm Models (10 total)` --references--> `ExpenseModel`  [INFERRED]
  docs/project-context.md → src/models/ExpenseModel.ts
- `Phase 1 — MVP (must have)` --references--> `DashboardScreen()`  [INFERRED]
  docs/upgrade-system-plan.md → src/modules/dashboard/DashboardScreen.tsx
- `Phase 1 — MVP (must have)` --references--> `DebtListScreen()`  [INFERRED]
  docs/upgrade-system-plan.md → src/modules/debt/screens/DebtListScreen.tsx
- `Phase 1 — MVP (must have)` --references--> `GroupedBarChart()`  [INFERRED]
  docs/upgrade-system-plan.md → src/components/charts/GroupedBarChart.tsx
- `Realm Models (10 total)` --references--> `CategoryModel`  [INFERRED]
  docs/project-context.md → src/models/CategoryModel.ts

## Import Cycles
- None detected.

## Communities (61 total, 4 thin omitted)

### Community 0 - "InvestmentFormScreen.tsx"
Cohesion: 0.06
Nodes (42): react-native-safe-area-context, @react-navigation/native, @realm/react, ButtonProps, styles, CurrencyInputProps, formatThousands(), styles (+34 more)

### Community 1 - "AllocationService.ts"
Cohesion: 0.22
Nodes (13): AccountModel, TransferModel, AccountInfo, ACCOUNT_PRESETS, ACCOUNT_TYPES, AccountType, getMainAccountId, getUnassigned() (+5 more)

### Community 2 - "prd-phase-3-local-financial-ai-assistant.md"
Cohesion: 0.04
Nodes (47): 10. Financial Score Explanation, 11. Recommendation Engine, 12. AI Financial Card, 13. Smart Financial Suggestion, 14. Data Model, 15. Service Architecture, 16. Main Flow, 17. Performance Requirement (+39 more)

### Community 3 - "ParametersScreen.tsx"
Cohesion: 0.06
Nodes (38): zustand, ASSET_CATEGORIES, DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES, GOAL_EMOJIS, INVESTMENT_TYPES, SAVING_EMOJIS, DAY_LABELS (+30 more)

### Community 4 - "PhysicalAssetFormScreen.tsx"
Cohesion: 0.14
Nodes (18): @react-navigation/native-stack, BackButton(), BackButtonProps, styles, Stack, CATEGORIES, fs, NavProp (+10 more)

### Community 5 - "theme/index.ts"
Cohesion: 0.12
Nodes (18): styles, ThemeScreen(), setThemeId(), Theme, THEME_ID, themeStorage, berry, DEFAULT_THEME_ID (+10 more)

### Community 6 - "DataScreen.tsx"
Cohesion: 0.20
Nodes (18): Realm Models (10 total), realm, CategoryModel, DebtModel, GoalModel, IncomeModel, InvestmentModel, PassiveIncomeModel (+10 more)

### Community 7 - "GoalFormScreen.tsx"
Cohesion: 0.15
Nodes (7): GoalFormScreen(), Props, styles, toNumber(), deleteGoal(), syncGoalStatus(), today()

### Community 8 - "expo"
Cohesion: 0.07
Nodes (26): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, blockedPermissions, package, predictiveBackGestureEnabled (+18 more)

### Community 9 - "BirthdaySurprise.tsx"
Cohesion: 0.17
Nodes (17): react-native-reanimated, buildBirthdayRecap(), BirthdaySurprise(), CAKE_HINTS, GIFT_HINTS, Stage, styles, useBirthdaySurprise (+9 more)

### Community 10 - "useDashboardData.ts"
Cohesion: 0.32
Nodes (10): useRealmRevision(), ExpenseModel, useDashboardData(), useDebts(), FreedomLevelData, useFreedomLevel(), getUntrackedInvestment(), runPassiveIncomeSchedule() (+2 more)

### Community 11 - "Text"
Cohesion: 0.21
Nodes (28): Card(), Text(), BirthdayCard(), BudgetSplitCard(), CashflowCalendarCard(), DayEntry, short(), Stat() (+20 more)

### Community 12 - "ActivityScreen.tsx"
Cohesion: 0.17
Nodes (16): ActivityScreen(), DropdownPill(), expenseDelta(), OptionSheet(), PeriodFilter, periodRange(), PERIODS, Props (+8 more)

### Community 13 - "Button"
Cohesion: 0.26
Nodes (22): AssetSuccessAnimation(), Button(), CurrencyInput(), InvestmentSuccessAnimation(), KeyboardForm(), PhysicalAssetFormScreen(), PhysicalAssetSellScreen(), Props (+14 more)

### Community 14 - "RootNavigator.tsx"
Cohesion: 0.07
Nodes (39): expo-linear-gradient, EmptyState(), FAB(), lighten(), Props, styles, AssetsNavigator(), DebtNavigator() (+31 more)

### Community 15 - "BirthdayLetter.tsx"
Cohesion: 0.31
Nodes (9): BirthdayRecap, closingLine(), BirthdayLetter(), Icon, Props, stats(), styles, BirthdayCelebration (+1 more)

### Community 16 - "ReminderListScreen.tsx"
Cohesion: 0.07
Nodes (60): dayjs, ReminderModel, ReminderRepeat, Stack, Chip(), Props, ReminderFormScreen(), styles (+52 more)

### Community 17 - "dependencies"
Cohesion: 0.06
Nodes (34): dependencies, babel-preset-expo, dayjs, expo, expo-background-task, expo-dev-client, expo-document-picker, expo-file-system (+26 more)

### Community 18 - "Project Context — Dompetku"
Cohesion: 0.14
Nodes (13): App Config, Architecture, Build Options, expo-file-system v56, expo-status-bar, Key Files, Known Breaking Changes (SDK 56), Project Context — Dompetku (+5 more)

### Community 19 - "9. Modules"
Cohesion: 0.13
Nodes (15): 9. Modules, Dashboard, Dashboard Module, Debt Module, Expense Module, Features, Features, Features (+7 more)

### Community 20 - "freedomLevel.ts"
Cohesion: 0.22
Nodes (12): ASSET_RATIO, clamp01(), criteriaFor(), Criterion, FIRE_MULTIPLIER, FreedomInput, FreedomResult, LevelDef (+4 more)

### Community 21 - "ProfileScreen.tsx"
Cohesion: 0.21
Nodes (17): AVATAR_COLORS, AVATAR_EMOJIS, avatarColor(), FINANCIAL_FOCUS, MAX_FOCUS, ProfileAvatar(), styles, profileCompleteness() (+9 more)

### Community 22 - "DiagnosisScreen.tsx"
Cohesion: 0.20
Nodes (16): expo-file-system, DiagnosisScreen(), Row(), SOURCE_LABEL, styles, buildReportText(), clearErrorLogs(), ErrorLogEntry (+8 more)

### Community 23 - "dompetku-prd.md"
Cohesion: 0.15
Nodes (12): 13. Offline First, 14. Performance Requirements, 16. Success Metrics, 1. Overview, 3. Product Goals, 4. Target Users, 6. Application Architecture, 7. Project Structure (+4 more)

### Community 24 - "package.json"
Cohesion: 0.11
Nodes (18): devDependencies, @types/react, typescript, main, name, private, version, babel-preset-expo (+10 more)

### Community 25 - "WalletScreen.tsx"
Cohesion: 0.26
Nodes (10): KeyboardShift(), HeroAction(), Legend(), styles, WalletScreen(), Tab, tabStyles, MainTabParamList (+2 more)

### Community 26 - "FlashText"
Cohesion: 0.05
Nodes (56): Dependency graph, Financial Freedom Level System — Implementation Plan, Phase 1 — MVP (must have), Phase 2 — Nice to have, Phase 3 — Advanced (not planned), react-native-svg, GroupedBarChart(), GroupedBarChartProps (+48 more)

### Community 27 - "App.tsx"
Cohesion: 0.25
Nodes (5): App(), { withAppBuildGradle }, expo, expo-status-bar, react-native-gesture-handler

### Community 28 - "Build Lokal — Android SDK Required"
Cohesion: 0.18
Nodes (10): Build APK — EAS Build (Cloud, No SDK), Build Lokal — Android SDK Required, Development (Expo Go), EAS Build Profiles (eas.json), Error: INSTALL_FAILED_INSUFFICIENT_STORAGE, Error: JAVA_HOME is not set, Error: No Android connected device found, Error: PATH rusak / perintah tidak ditemukan (+2 more)

### Community 29 - "AppLockGate.tsx"
Cohesion: 0.10
Nodes (46): AppLockGate(), formatWait(), LockScreen(), Mode, styles, Key(), KEYS, PinPad() (+38 more)

### Community 30 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, paths, strict, extends, include

### Community 31 - "Cake.tsx"
Cohesion: 0.40
Nodes (5): Cake(), CANDLES, Flame(), Props, styles

### Community 32 - "5. Technology Stack"
Cohesion: 0.22
Nodes (9): 5. Technology Stack, Charts, Date, Forms, Framework, Local Database, Navigation, Secure Storage (+1 more)

### Community 33 - "Confetti.tsx"
Cohesion: 0.47
Nodes (5): Confetti(), Piece(), PieceSpec, rand(), styles

### Community 34 - "InvestmentSuccessAnimation.tsx"
Cohesion: 0.50
Nodes (3): CONFIG, InvestmentMoveKind, Props

### Community 35 - "11. Data Models"
Cohesion: 0.25
Nodes (8): 11. Data Models, Debt, Expense, Goal, Income, Investment, Physical Asset, Saving

### Community 36 - "12. Financial Calculations"
Cohesion: 0.29
Nodes (7): 12. Financial Calculations, Cash, Cashflow, Debt Ratio, Goal Progress, Net Worth, Savings

### Community 37 - "DebtFormScreen.tsx"
Cohesion: 0.50
Nodes (7): DebtFormScreen(), Props, styles, toNumber(), getLoanIncome(), syncLoanIncome(), loanRef()

### Community 38 - "ExpenseFormScreen.tsx"
Cohesion: 0.10
Nodes (39): @hookform/resolvers, react-hook-form, zod, DateInput(), Input, MoneyDropAnimation(), SavingSuccessAnimation(), TransactionSuccessAnimation() (+31 more)

### Community 39 - "10. Dashboard Widgets"
Cohesion: 0.33
Nodes (6): 10. Dashboard Widgets, Cashflow, Financial Suggestion, Financial Summary, Goals, Reminder

### Community 40 - "RADIUS"
Cohesion: 0.12
Nodes (19): ProgressBar(), ProgressBarProps, styles, Props, styles, Summary, amountText(), styles (+11 more)

### Community 41 - "COLORS"
Cohesion: 0.13
Nodes (23): CardProps, styles, styles, styles, IconBtn(), ItemHead(), MenuEditScreen(), styles (+15 more)

### Community 42 - "DebtReminderBackgroundTask.ts"
Cohesion: 0.18
Nodes (9): expo-background-task, expo-notifications, expo-task-manager, react-native-mmkv, realmConfig, LEGACY_TASK_NAMES, saveSettings(), storage (+1 more)

### Community 43 - "Income Module"
Cohesion: 0.50
Nodes (4): Allocation, Features, Income Module, Metrics

### Community 44 - "Settings Module"
Cohesion: 0.50
Nodes (4): Backup, Categories, Parameters, Settings Module

### Community 46 - "CategoryFormScreen.tsx"
Cohesion: 0.11
Nodes (23): migrateDebtsToV17(), NewExpense, OldDebt, OldPayment, ALL_MODELS, Props, CategoryFormScreen(), CategoryNameInput() (+15 more)

### Community 47 - "15. Future Roadmap"
Cohesion: 0.67
Nodes (3): 15. Future Roadmap, Phase 2, Phase 3

### Community 48 - "2. Objectives"
Cohesion: 0.67
Nodes (3): 2. Objectives, Primary Objectives, Secondary Objectives

### Community 50 - "MoneyDropAnimation.tsx"
Cohesion: 0.16
Nodes (11): Coin(), COINS, MoneyDropMode, Props, styles, Props, SAVING_CONFIG, SavingMoveKind (+3 more)

### Community 51 - "AppProviders.tsx"
Cohesion: 0.21
Nodes (14): AppInner(), AppProviders(), navigationRef, navTheme, styles, useOpenFromNotification(), RootNavigator(), registerDebtReminderBackgroundTask() (+6 more)

### Community 54 - "CashflowScreen.tsx"
Cohesion: 0.14
Nodes (23): DayHeader(), DaySection, groupByDate(), TxRow(), AccountDetailScreen(), Action(), Props, Row (+15 more)

### Community 56 - "react-native"
Cohesion: 0.11
Nodes (26): @expo/vector-icons, react-native, EmptyStateProps, styles, styles, Props, styles, Tone (+18 more)

### Community 57 - "ErrorBoundary.tsx"
Cohesion: 0.22
Nodes (4): ErrorBoundary, Props, State, styles

### Community 59 - "common/index.ts"
Cohesion: 0.11
Nodes (16): buildCalendarDays(), DateInputProps, MONTH_NAMES, styles, WEEKDAYS, YEAR_RANGE, InputProps, mergeRefs() (+8 more)

### Community 61 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, android, ios, start, web

### Community 62 - "birthday.ts"
Cohesion: 0.29
Nodes (9): birthdayLine(), currentAge(), FIELDS, BirthdayInfo, birthdayInYear(), getBirthdayCelebration(), getBirthdayInfo(), SURPRISE_GRACE_DAYS (+1 more)

### Community 63 - "react"
Cohesion: 0.22
Nodes (7): react, AssetMoveKind, CONFIG, Props, Stack, TransactionNavigator(), CashflowStackParamList

## Knowledge Gaps
- **7 isolated node(s):** `babel-preset-expo`, `expo-dev-client`, `expo-splash-screen`, `react-native-screens`, `@types/react` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 519 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `InvestmentFormScreen.tsx`, `AllocationService.ts`, `ParametersScreen.tsx`, `PhysicalAssetFormScreen.tsx`, `theme/index.ts`, `DataScreen.tsx`, `GoalFormScreen.tsx`, `BirthdaySurprise.tsx`, `useDashboardData.ts`, `Text`, `ActivityScreen.tsx`, `Button`, `RootNavigator.tsx`, `BirthdayLetter.tsx`, `ReminderListScreen.tsx`, `ProfileScreen.tsx`, `DiagnosisScreen.tsx`, `package.json`, `WalletScreen.tsx`, `FlashText`, `App.tsx`, `AppLockGate.tsx`, `Cake.tsx`, `Confetti.tsx`, `InvestmentSuccessAnimation.tsx`, `DebtFormScreen.tsx`, `ExpenseFormScreen.tsx`, `RADIUS`, `COLORS`, `CategoryFormScreen.tsx`, `MoneyDropAnimation.tsx`, `AppProviders.tsx`, `CashflowScreen.tsx`, `react-native`, `ErrorBoundary.tsx`, `common/index.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `babel-preset-expo`, `expo-dev-client`, `expo-splash-screen` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `InvestmentFormScreen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06485671191553545 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `prd-phase-3-local-financial-ai-assistant.md` be split into smaller, more focused modules?**
  _Cohesion score 0.041666666666666664 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react-native` to `InvestmentFormScreen.tsx`, `ParametersScreen.tsx`, `PhysicalAssetFormScreen.tsx`, `theme/index.ts`, `DataScreen.tsx`, `GoalFormScreen.tsx`, `BirthdaySurprise.tsx`, `Text`, `ActivityScreen.tsx`, `Button`, `RootNavigator.tsx`, `BirthdayLetter.tsx`, `ReminderListScreen.tsx`, `ProfileScreen.tsx`, `DiagnosisScreen.tsx`, `package.json`, `WalletScreen.tsx`, `FlashText`, `AppLockGate.tsx`, `Cake.tsx`, `Confetti.tsx`, `DebtFormScreen.tsx`, `ExpenseFormScreen.tsx`, `RADIUS`, `COLORS`, `CategoryFormScreen.tsx`, `MoneyDropAnimation.tsx`, `AppProviders.tsx`, `CashflowScreen.tsx`, `ErrorBoundary.tsx`, `common/index.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `ParametersScreen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06039488966318235 - nodes in this community are weakly interconnected._