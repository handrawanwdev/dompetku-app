# Graph Report - Dompetku  (2026-12-12)

## Corpus Check
- 175 files · ~210,651 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 1169 nodes · 4427 edges · 59 communities (53 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `091840f3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- currency.ts
- prd-phase-3-local-financial-ai-assistant.md
- budget.ts
- InvestmentFormScreen.tsx
- ICON_SIZES
- CashflowScreen.tsx
- SummaryGrid.tsx
- expo
- BirthdaySurprise.tsx
- BackButton
- Text
- ActivityScreen.tsx
- CategoryFormScreen.tsx
- PassiveIncomeListScreen.tsx
- GoalDetailScreen.tsx
- AppProviders.tsx
- dependencies
- Project Context — Dompetku
- 9. Modules
- freedomLevel.ts
- theme/index.ts
- DiagnosisScreen.tsx
- dompetku-prd.md
- package.json
- AppLockService.ts
- formatCurrency
- expo
- Build Lokal — Android SDK Required
- AppLockGate.tsx
- tsconfig.json
- DebtFormScreen.tsx
- 5. Technology Stack
- DebtDetailScreen.tsx
- AccountFormScreen.tsx
- 11. Data Models
- 12. Financial Calculations
- Financial Freedom Level System — Implementation Plan
- PhysicalAssetListScreen.tsx
- 10. Dashboard Widgets
- devDependencies
- @expo/vector-icons
- RADIUS
- Income Module
- Settings Module
- ReminderListScreen.tsx
- dataFlash.ts
- 15. Future Roadmap
- 2. Objectives
- AGENTS.md
- RootNavigator.tsx
- InvestmentListScreen.tsx
- ErrorBoundary
- sha256.ts
- ExpenseFormScreen.tsx
- scripts
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `Text()` - 105 edges
2. `react` - 102 edges
3. `COLORS` - 91 edges
4. `react-native` - 87 edges
5. `FONTS` - 74 edges
6. `SPACING` - 72 edges
7. `formatCurrency()` - 72 edges
8. `RADIUS` - 67 edges
9. `FlashText()` - 61 edges
10. `@expo/vector-icons` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Phase 1 — MVP (must have)` --references--> `DashboardScreen()`  [INFERRED]
  docs/upgrade-system-plan.md → src/modules/dashboard/DashboardScreen.tsx
- `Phase 1 — MVP (must have)` --references--> `DebtListScreen()`  [INFERRED]
  docs/upgrade-system-plan.md → src/modules/debt/screens/DebtListScreen.tsx
- `Phase 1 — MVP (must have)` --references--> `GroupedBarChart()`  [INFERRED]
  docs/upgrade-system-plan.md → src/components/charts/GroupedBarChart.tsx
- `Realm Models (10 total)` --references--> `CategoryModel`  [INFERRED]
  docs/project-context.md → src/models/CategoryModel.ts
- `Realm Models (10 total)` --references--> `DebtModel`  [INFERRED]
  docs/project-context.md → src/models/DebtModel.ts

## Import Cycles
- None detected.

## Communities (59 total, 6 thin omitted)

### Community 0 - "react"
Cohesion: 0.07
Nodes (43): react, react-native, react-native-svg, GroupedBarChartProps, GroupedDataPoint, styles, CardProps, styles (+35 more)

### Community 1 - "currency.ts"
Cohesion: 0.25
Nodes (12): Phase 1 — MVP (must have), GroupedBarChart(), CategoryBarList(), categoryBreakdown(), KindBarList(), kindBreakdown(), Mode, ReportScreen() (+4 more)

### Community 2 - "prd-phase-3-local-financial-ai-assistant.md"
Cohesion: 0.04
Nodes (47): 10. Financial Score Explanation, 11. Recommendation Engine, 12. AI Financial Card, 13. Smart Financial Suggestion, 14. Data Model, 15. Service Architecture, 16. Main Flow, 17. Performance Requirement (+39 more)

### Community 3 - "budget.ts"
Cohesion: 0.06
Nodes (42): zustand, ASSET_CATEGORIES, DEFAULT_INCOME_CATEGORIES, GOAL_EMOJIS, INVESTMENT_TYPES, SAVING_EMOJIS, Props, DAY_LABELS (+34 more)

### Community 4 - "InvestmentFormScreen.tsx"
Cohesion: 0.09
Nodes (34): react-native-safe-area-context, @realm/react, CurrencyInput(), CurrencyInputProps, formatThousands(), styles, useKeyboardFormScroll(), CATEGORIES (+26 more)

### Community 5 - "ICON_SIZES"
Cohesion: 0.09
Nodes (25): NotifPermissionBanner(), styles, GROUPS, NOTIF_OPTIONS, Row(), SettingsScreen(), styles, styles (+17 more)

### Community 6 - "CashflowScreen.tsx"
Cohesion: 0.06
Nodes (80): Realm Models (10 total), dayjs, realm, DEFAULT_EXPENSE_CATEGORIES, migrateDebtsToV17(), NewExpense, OldDebt, OldPayment (+72 more)

### Community 7 - "SummaryGrid.tsx"
Cohesion: 0.25
Nodes (6): Props, styles, Summary, styles, Summary, DashboardData

### Community 8 - "expo"
Cohesion: 0.07
Nodes (26): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, blockedPermissions, package, predictiveBackGestureEnabled (+18 more)

### Community 9 - "BirthdaySurprise.tsx"
Cohesion: 0.07
Nodes (45): react-native-reanimated, BirthdayRecap, buildBirthdayRecap(), closingLine(), BirthdaySurprise(), CAKE_HINTS, GIFT_HINTS, Stage (+37 more)

### Community 10 - "BackButton"
Cohesion: 0.17
Nodes (24): BackButton(), BackButtonProps, styles, Button(), ButtonProps, styles, PhysicalAssetSellScreen(), Props (+16 more)

### Community 11 - "Text"
Cohesion: 0.15
Nodes (33): Card(), Text(), BirthdayCard(), styles, BudgetSplitCard(), styles, CashflowCalendarCard(), DayEntry (+25 more)

### Community 12 - "ActivityScreen.tsx"
Cohesion: 0.07
Nodes (43): KeyboardShift(), DayHeader(), dayLabel(), DaySection, groupByDate(), styles, TX_ICON_SIZE, TxRow() (+35 more)

### Community 13 - "CategoryFormScreen.tsx"
Cohesion: 0.16
Nodes (12): FormProps, KeyboardForm(), KeyboardFormContext, Measurable, ScrollToNode, ShiftProps, styles, CategoryFormScreen() (+4 more)

### Community 14 - "PassiveIncomeListScreen.tsx"
Cohesion: 0.15
Nodes (11): categoryMeta(), PassiveIncomeListScreen(), styles, endOfMonth(), startOfMonth(), frequencyLabel(), getPassiveIncomeStatus(), PASSIVE_INCOME_CATEGORIES (+3 more)

### Community 15 - "GoalDetailScreen.tsx"
Cohesion: 0.23
Nodes (16): ProgressBar(), GoalsCard(), SummaryGrid(), Stack, GoalDetailScreen(), Props, Row(), styles (+8 more)

### Community 16 - "AppProviders.tsx"
Cohesion: 0.18
Nodes (17): App(), expo-status-bar, react-native-gesture-handler, AppLockGate(), AppInner(), AppProviders(), navigationRef, navTheme (+9 more)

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

### Community 21 - "theme/index.ts"
Cohesion: 0.17
Nodes (19): AVATAR_COLORS, AVATAR_EMOJIS, avatarColor(), FINANCIAL_FOCUS, MAX_FOCUS, ProfileAvatar(), styles, profileCompleteness() (+11 more)

### Community 22 - "DiagnosisScreen.tsx"
Cohesion: 0.22
Nodes (15): DiagnosisScreen(), Row(), SOURCE_LABEL, styles, buildReportText(), clearErrorLogs(), ErrorLogEntry, ErrorSource (+7 more)

### Community 23 - "dompetku-prd.md"
Cohesion: 0.15
Nodes (12): 13. Offline First, 14. Performance Requirements, 16. Success Metrics, 1. Overview, 3. Product Goals, 4. Target Users, 6. Application Architecture, 7. Project Structure (+4 more)

### Community 24 - "package.json"
Cohesion: 0.11
Nodes (18): main, name, private, version, babel-preset-expo, expo-background-task, expo-dev-client, expo-document-picker (+10 more)

### Community 25 - "AppLockService.ts"
Cohesion: 0.21
Nodes (16): AppLockScreen(), Row(), styles, authenticateBiometric(), consumeAutoLockPause(), DeviceAuthInfo, getBiometricEnabled(), getRelockAfter() (+8 more)

### Community 26 - "formatCurrency"
Cohesion: 0.15
Nodes (18): AmountDisplay(), AmountDisplayProps, sizes, styles, childText(), deltaLabel(), FlashText(), formatLike() (+10 more)

### Community 28 - "Build Lokal — Android SDK Required"
Cohesion: 0.18
Nodes (10): Build APK — EAS Build (Cloud, No SDK), Build Lokal — Android SDK Required, Development (Expo Go), EAS Build Profiles (eas.json), Error: INSTALL_FAILED_INSUFFICIENT_STORAGE, Error: JAVA_HOME is not set, Error: No Android connected device found, Error: PATH rusak / perintah tidak ditemukan (+2 more)

### Community 29 - "AppLockGate.tsx"
Cohesion: 0.15
Nodes (25): formatWait(), LockScreen(), Mode, styles, Key(), KEYS, PinPad(), Props (+17 more)

### Community 30 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, paths, strict, extends, include

### Community 31 - "DebtFormScreen.tsx"
Cohesion: 0.50
Nodes (7): DebtFormScreen(), Props, styles, toNumber(), getLoanIncome(), syncLoanIncome(), loanRef()

### Community 32 - "5. Technology Stack"
Cohesion: 0.22
Nodes (9): 5. Technology Stack, Charts, Date, Forms, Framework, Local Database, Navigation, Secure Storage (+1 more)

### Community 33 - "DebtDetailScreen.tsx"
Cohesion: 0.20
Nodes (13): EmptyState(), DebtNavigator(), Stack, DebtDetailScreen(), Props, Row(), styles, DebtItem() (+5 more)

### Community 34 - "AccountFormScreen.tsx"
Cohesion: 0.23
Nodes (13): Input, mergeRefs(), AccountFormScreen(), Props, styles, Props, styles, TransferFormScreen() (+5 more)

### Community 35 - "11. Data Models"
Cohesion: 0.25
Nodes (8): 11. Data Models, Debt, Expense, Goal, Income, Investment, Physical Asset, Saving

### Community 36 - "12. Financial Calculations"
Cohesion: 0.29
Nodes (7): 12. Financial Calculations, Cash, Cashflow, Debt Ratio, Goal Progress, Net Worth, Savings

### Community 37 - "Financial Freedom Level System — Implementation Plan"
Cohesion: 0.40
Nodes (4): Dependency graph, Financial Freedom Level System — Implementation Plan, Phase 2 — Nice to have, Phase 3 — Advanced (not planned)

### Community 38 - "PhysicalAssetListScreen.tsx"
Cohesion: 0.20
Nodes (12): expo-linear-gradient, @react-navigation/native, FAB(), lighten(), Props, styles, CATEGORY_EMOJIS, CATEGORY_LABELS (+4 more)

### Community 39 - "10. Dashboard Widgets"
Cohesion: 0.33
Nodes (6): 10. Dashboard Widgets, Cashflow, Financial Suggestion, Financial Summary, Goals, Reminder

### Community 40 - "devDependencies"
Cohesion: 0.67
Nodes (3): devDependencies, @types/react, typescript

### Community 41 - "@expo/vector-icons"
Cohesion: 0.15
Nodes (19): @expo/vector-icons, styles, IconBtn(), ItemHead(), MenuEditScreen(), styles, MainTabNavigator(), Tab (+11 more)

### Community 42 - "RADIUS"
Cohesion: 0.24
Nodes (9): Props, Reminder, styles, amountText(), Props, Reminder, RemindersSection(), styles (+1 more)

### Community 43 - "Income Module"
Cohesion: 0.50
Nodes (4): Allocation, Features, Income Module, Metrics

### Community 44 - "Settings Module"
Cohesion: 0.50
Nodes (4): Backup, Categories, Parameters, Settings Module

### Community 45 - "ReminderListScreen.tsx"
Cohesion: 0.06
Nodes (60): expo-notifications, react-native-mmkv, ReminderModel, ReminderRepeat, Chip(), Props, styles, toNumber() (+52 more)

### Community 46 - "dataFlash.ts"
Cohesion: 0.31
Nodes (8): hasRecentUpsert(), idAt(), isRecentInsert(), listen(), markDataUpsert(), pruneIds(), recentIds, UPSERT_TYPES

### Community 47 - "15. Future Roadmap"
Cohesion: 0.67
Nodes (3): 15. Future Roadmap, Phase 2, Phase 3

### Community 48 - "2. Objectives"
Cohesion: 0.67
Nodes (3): 2. Objectives, Primary Objectives, Secondary Objectives

### Community 50 - "RootNavigator.tsx"
Cohesion: 0.21
Nodes (10): @react-navigation/native-stack, AssetsNavigator(), Stack, AssetsStackParamList, GoalNavigator(), PassiveIncomeNavigator(), Stack, ReminderNavigator() (+2 more)

### Community 51 - "InvestmentListScreen.tsx"
Cohesion: 0.36
Nodes (7): InvestmentListScreen(), styles, SummaryCol(), TYPE_EMOJIS, TYPE_LABELS, calcProfitLoss(), calcROI()

### Community 53 - "sha256.ts"
Cohesion: 0.67
Nodes (3): K, sha256(), utf8()

### Community 60 - "ExpenseFormScreen.tsx"
Cohesion: 0.11
Nodes (29): @hookform/resolvers, react-hook-form, zod, DateInput(), ExpenseFormScreen(), FormValues, NavProp, RouteType (+21 more)

### Community 61 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, android, ios, start, web

## Knowledge Gaps
- **7 isolated node(s):** `babel-preset-expo`, `expo-dev-client`, `expo-splash-screen`, `react-native-screens`, `@types/react` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 505 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `currency.ts`, `budget.ts`, `InvestmentFormScreen.tsx`, `ICON_SIZES`, `CashflowScreen.tsx`, `SummaryGrid.tsx`, `BirthdaySurprise.tsx`, `BackButton`, `Text`, `ActivityScreen.tsx`, `CategoryFormScreen.tsx`, `PassiveIncomeListScreen.tsx`, `GoalDetailScreen.tsx`, `AppProviders.tsx`, `theme/index.ts`, `DiagnosisScreen.tsx`, `package.json`, `AppLockService.ts`, `formatCurrency`, `AppLockGate.tsx`, `DebtFormScreen.tsx`, `DebtDetailScreen.tsx`, `AccountFormScreen.tsx`, `PhysicalAssetListScreen.tsx`, `@expo/vector-icons`, `RADIUS`, `ReminderListScreen.tsx`, `dataFlash.ts`, `RootNavigator.tsx`, `InvestmentListScreen.tsx`, `ExpenseFormScreen.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `babel-preset-expo`, `expo-dev-client`, `expo-splash-screen` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06623376623376623 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react` to `currency.ts`, `budget.ts`, `InvestmentFormScreen.tsx`, `ICON_SIZES`, `CashflowScreen.tsx`, `SummaryGrid.tsx`, `BirthdaySurprise.tsx`, `BackButton`, `Text`, `ActivityScreen.tsx`, `CategoryFormScreen.tsx`, `PassiveIncomeListScreen.tsx`, `GoalDetailScreen.tsx`, `AppProviders.tsx`, `theme/index.ts`, `DiagnosisScreen.tsx`, `package.json`, `AppLockService.ts`, `formatCurrency`, `AppLockGate.tsx`, `DebtFormScreen.tsx`, `DebtDetailScreen.tsx`, `AccountFormScreen.tsx`, `PhysicalAssetListScreen.tsx`, `@expo/vector-icons`, `RADIUS`, `ReminderListScreen.tsx`, `InvestmentListScreen.tsx`, `ExpenseFormScreen.tsx`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `prd-phase-3-local-financial-ai-assistant.md` be split into smaller, more focused modules?**
  _Cohesion score 0.041666666666666664 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `budget.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06105457909343201 - nodes in this community are weakly interconnected._