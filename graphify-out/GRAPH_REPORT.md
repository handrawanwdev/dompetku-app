# Graph Report - Dompetku  (2026-11-29)

## Corpus Check
- 179 files · ~208,018 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 1172 nodes · 4192 edges · 55 communities (50 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `054e2afd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TAD — ForgeOS Project
- AppProviders.tsx
- prd-phase-3-local-financial-ai-assistant.md
- types/index.ts
- Text
- FONTS
- budget.ts
- SPEC — ForgeOS Project
- expo
- BirthdaySurprise.tsx
- MenuEditScreen.tsx
- realm.ts
- common/index.ts
- RADIUS
- ReminderListScreen.tsx
- theme/index.ts
- debt.ts
- dependencies
- Project Context — Dompetku
- 9. Modules
- palettes.ts
- ProfileEditScreen.tsx
- DebtReminderBackgroundTask.ts
- dompetku-prd.md
- package.json
- GoalDetailScreen.tsx
- ExpenseFormScreen.tsx
- PassiveIncomeListScreen.tsx
- Build Lokal — Android SDK Required
- ProfileScreen.tsx
- tsconfig.json
- react
- 5. Technology Stack
- 11. Data Models
- 12. Financial Calculations
- BackButton
- DateInput.tsx
- 10. Dashboard Widgets
- formatCurrency
- DataScreen.tsx
- Income Module
- Settings Module
- ReminderScheduler.ts
- 15. Future Roadmap
- 2. Objectives
- AGENTS.md
- COLORS
- SPACING
- InvestmentListScreen.tsx
- InvestmentFormScreen.tsx
- ReportScreen.tsx
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `Text()` - 106 edges
2. `react` - 104 edges
3. `COLORS` - 96 edges
4. `react-native` - 87 edges
5. `FONTS` - 75 edges
6. `SPACING` - 74 edges
7. `RADIUS` - 70 edges
8. `formatCurrency()` - 69 edges
9. `@expo/vector-icons` - 57 edges
10. `BackButton()` - 50 edges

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

## Communities (55 total, 5 thin omitted)

### Community 0 - "TAD — ForgeOS Project"
Cohesion: 0.11
Nodes (17): 10. Infrastructure, 11. Observability, 12. External Integrations, 13. Technology Stack, 14. Deployment Architecture, 15. Technical Decisions, 16. Architecture Constraints, 1. Architecture Overview (+9 more)

### Community 1 - "AppProviders.tsx"
Cohesion: 0.05
Nodes (72): App(), expo-status-bar, react-native-gesture-handler, AppLockGate(), formatWait(), LockScreen(), Mode, styles (+64 more)

### Community 2 - "prd-phase-3-local-financial-ai-assistant.md"
Cohesion: 0.04
Nodes (47): 10. Financial Score Explanation, 11. Recommendation Engine, 12. AI Financial Card, 13. Smart Financial Suggestion, 14. Data Model, 15. Service Architecture, 16. Main Flow, 17. Performance Requirement (+39 more)

### Community 3 - "types/index.ts"
Cohesion: 0.08
Nodes (24): ASSET_CATEGORIES, DEFAULT_INCOME_CATEGORIES, GOAL_EMOJIS, INVESTMENT_TYPES, SAVING_EMOJIS, AssetCategory, Category, DashboardSummary (+16 more)

### Community 4 - "Text"
Cohesion: 0.06
Nodes (77): @react-navigation/bottom-tabs, Card(), Text(), DayHeader(), dayLabel(), DaySection, groupByDate(), styles (+69 more)

### Community 5 - "FONTS"
Cohesion: 0.16
Nodes (10): Props, styles, TextProps, variantStyles, weightMap, KEYS, Props, styles (+2 more)

### Community 6 - "budget.ts"
Cohesion: 0.24
Nodes (11): zustand, DEFAULT_SETTINGS, SettingsState, useSettingsStore, validTargets(), AppSettings, DEFAULT_KIND_TARGETS, KEPT_KINDS (+3 more)

### Community 7 - "SPEC — ForgeOS Project"
Cohesion: 0.17
Nodes (11): 10. Open Questions, 1. Overview, 2. Goals, 3. Actors, 4. Requirements, 5. Domain, 6. Capabilities, 7. Business Flows (+3 more)

### Community 8 - "expo"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, blockedPermissions, package, predictiveBackGestureEnabled (+17 more)

### Community 9 - "BirthdaySurprise.tsx"
Cohesion: 0.09
Nodes (33): expo-linear-gradient, BirthdayRecap, closingLine(), BirthdaySurprise(), CAKE_HINTS, GIFT_HINTS, Stage, styles (+25 more)

### Community 10 - "MenuEditScreen.tsx"
Cohesion: 0.23
Nodes (13): styles, IconBtn(), ItemHead(), MenuEditScreen(), styles, ALL_MENU_IDS, DEFAULT_MENU, MENU_ITEMS (+5 more)

### Community 11 - "realm.ts"
Cohesion: 0.14
Nodes (19): DEFAULT_EXPENSE_CATEGORIES, migrateDebtsToV17(), NewExpense, OldDebt, OldPayment, realmConfig, ALL_MODELS, CategoriesScreen() (+11 more)

### Community 12 - "common/index.ts"
Cohesion: 0.13
Nodes (14): AmountDisplay(), AmountDisplayProps, sizes, styles, Props, Reminder, styles, Props (+6 more)

### Community 13 - "RADIUS"
Cohesion: 0.09
Nodes (25): @expo/vector-icons, BackButtonProps, styles, Props, styles, Icon, styles, Props (+17 more)

### Community 14 - "ReminderListScreen.tsx"
Cohesion: 0.15
Nodes (19): ReminderModel, NotifPermissionBanner(), ReminderNavigator(), Stack, Chip(), Props, ReminderFormScreen(), styles (+11 more)

### Community 15 - "theme/index.ts"
Cohesion: 0.18
Nodes (11): GROUPS, NOTIF_OPTIONS, styles, styles, ThemeScreen(), setThemeId(), Theme, THEME_ID (+3 more)

### Community 16 - "debt.ts"
Cohesion: 0.16
Nodes (19): dayjs, ReminderRepeat, buildBirthdayRecap(), buildDebtInfos(), DebtInfo, DebtLike, DebtPaymentLike, dueStatus() (+11 more)

### Community 17 - "dependencies"
Cohesion: 0.06
Nodes (34): dependencies, babel-preset-expo, dayjs, expo, expo-background-task, expo-dev-client, expo-document-picker, expo-file-system (+26 more)

### Community 18 - "Project Context — Dompetku"
Cohesion: 0.14
Nodes (13): App Config, Architecture, Build Options, expo-file-system v56, expo-status-bar, Key Files, Known Breaking Changes (SDK 56), Project Context — Dompetku (+5 more)

### Community 19 - "9. Modules"
Cohesion: 0.13
Nodes (15): 9. Modules, Dashboard, Dashboard Module, Debt Module, Expense Module, Features, Features, Features (+7 more)

### Community 20 - "palettes.ts"
Cohesion: 0.18
Nodes (10): berry, DEFAULT_THEME_ID, honey, lilac, mint, ocean, peach, rose (+2 more)

### Community 21 - "ProfileEditScreen.tsx"
Cohesion: 0.28
Nodes (11): AVATAR_COLORS, AVATAR_EMOJIS, avatarColor(), FINANCIAL_FOCUS, MAX_FOCUS, ProfileAvatar(), styles, ProfileEditScreen() (+3 more)

### Community 22 - "DebtReminderBackgroundTask.ts"
Cohesion: 0.18
Nodes (9): expo-background-task, expo-notifications, expo-task-manager, react-native-mmkv, LEGACY_TASK_NAMES, refreshAllReminders(), saveSettings(), storage (+1 more)

### Community 23 - "dompetku-prd.md"
Cohesion: 0.15
Nodes (12): 13. Offline First, 14. Performance Requirements, 16. Success Metrics, 1. Overview, 3. Product Goals, 4. Target Users, 6. Application Architecture, 7. Project Structure (+4 more)

### Community 24 - "package.json"
Cohesion: 0.07
Nodes (25): devDependencies, @types/react, typescript, main, name, private, scripts, android (+17 more)

### Community 25 - "GoalDetailScreen.tsx"
Cohesion: 0.22
Nodes (14): @react-navigation/native, @react-navigation/native-stack, Stack, GoalDetailScreen(), Props, Row(), styles, GoalItem() (+6 more)

### Community 26 - "ExpenseFormScreen.tsx"
Cohesion: 0.08
Nodes (55): @hookform/resolvers, react-hook-form, zod, CurrencyInput(), formatThousands(), DateInput(), Input, SavingSuccessAnimation() (+47 more)

### Community 27 - "PassiveIncomeListScreen.tsx"
Cohesion: 0.21
Nodes (14): ProgressBar(), PassiveIncomeNavigator(), Stack, categoryMeta(), PassiveIncomeListScreen(), PassiveIncomeStackParamList, styles, endOfMonth() (+6 more)

### Community 28 - "Build Lokal — Android SDK Required"
Cohesion: 0.20
Nodes (9): Build APK — EAS Build (Cloud, No SDK), Build Lokal — Android SDK Required, Development (Expo Go), EAS Build Profiles (eas.json), Error: JAVA_HOME is not set, Error: No Android connected device found, Error: PATH rusak / perintah tidak ditemukan, Error: spawn adb ENOENT (+1 more)

### Community 29 - "ProfileScreen.tsx"
Cohesion: 0.35
Nodes (9): birthdayLine(), currentAge(), FIELDS, profileCompleteness(), InfoRow(), ProfileScreen(), styles, useJoinedSince() (+1 more)

### Community 30 - "tsconfig.json"
Cohesion: 0.29
Nodes (6): expo/tsconfig.base, compilerOptions, paths, strict, extends, include

### Community 31 - "react"
Cohesion: 0.11
Nodes (22): react, react-native, ButtonProps, styles, CardProps, styles, EmptyStateProps, styles (+14 more)

### Community 32 - "5. Technology Stack"
Cohesion: 0.22
Nodes (9): 5. Technology Stack, Charts, Date, Forms, Framework, Local Database, Navigation, Secure Storage (+1 more)

### Community 35 - "11. Data Models"
Cohesion: 0.25
Nodes (8): 11. Data Models, Debt, Expense, Goal, Income, Investment, Physical Asset, Saving

### Community 36 - "12. Financial Calculations"
Cohesion: 0.29
Nodes (7): 12. Financial Calculations, Cash, Cashflow, Debt Ratio, Goal Progress, Net Worth, Savings

### Community 37 - "BackButton"
Cohesion: 0.16
Nodes (24): react-native-safe-area-context, AssetSuccessAnimation(), BackButton(), Button(), InvestmentSuccessAnimation(), Stack, AssetsStackParamList, CATEGORY_EMOJIS (+16 more)

### Community 38 - "DateInput.tsx"
Cohesion: 0.29
Nodes (6): buildCalendarDays(), DateInputProps, MONTH_NAMES, styles, WEEKDAYS, YEAR_RANGE

### Community 39 - "10. Dashboard Widgets"
Cohesion: 0.33
Nodes (6): 10. Dashboard Widgets, Cashflow, Financial Suggestion, Financial Summary, Goals, Reminder

### Community 40 - "formatCurrency"
Cohesion: 0.20
Nodes (14): DebtNavigator(), Stack, DebtDetailScreen(), Props, Row(), styles, DebtItem(), DebtListScreen() (+6 more)

### Community 41 - "DataScreen.tsx"
Cohesion: 0.07
Nodes (69): Realm Models (10 total), realm, @realm/react, AccountModel, CategoryModel, DebtModel, ExpenseModel, GoalModel (+61 more)

### Community 43 - "Income Module"
Cohesion: 0.50
Nodes (4): Allocation, Features, Income Module, Metrics

### Community 44 - "Settings Module"
Cohesion: 0.50
Nodes (4): Backup, Categories, Parameters, Settings Module

### Community 46 - "ReminderScheduler.ts"
Cohesion: 0.27
Nodes (17): BillReminderInput, cancelByPrefix(), DAILY_REMINDER_HOURS, DebtReminderInput, refreshBillReminders(), refreshBirthdayReminders(), refreshDailyReminders(), refreshDebtReminders() (+9 more)

### Community 47 - "15. Future Roadmap"
Cohesion: 0.67
Nodes (3): 15. Future Roadmap, Phase 2, Phase 3

### Community 48 - "2. Objectives"
Cohesion: 0.67
Nodes (3): 2. Objectives, Primary Objectives, Secondary Objectives

### Community 50 - "COLORS"
Cohesion: 0.09
Nodes (25): react-native-reanimated, AssetMoveKind, CONFIG, Props, CONFIG, InvestmentMoveKind, Props, Coin() (+17 more)

### Community 51 - "SPACING"
Cohesion: 0.14
Nodes (11): CurrencyInputProps, styles, Props, State, styles, styles, NavProp, Props (+3 more)

### Community 54 - "InvestmentListScreen.tsx"
Cohesion: 0.22
Nodes (12): EmptyState(), FAB(), lighten(), Stack, InvestmentListScreen(), InvestmentStackParamList, styles, SummaryCol() (+4 more)

### Community 56 - "InvestmentFormScreen.tsx"
Cohesion: 0.13
Nodes (20): PurchaseToggle(), CATEGORIES, Field(), fs, NavProp, PhysicalAssetFormScreen(), Props, RoutePropT (+12 more)

### Community 59 - "ReportScreen.tsx"
Cohesion: 0.08
Nodes (33): Dependency graph, Financial Freedom Level System — Implementation Plan, Phase 1 — MVP (must have), Phase 2 — Nice to have, Phase 3 — Advanced (not planned), react-native-svg, GroupedBarChart(), GroupedBarChartProps (+25 more)

## Knowledge Gaps
- **7 isolated node(s):** `babel-preset-expo`, `expo-dev-client`, `expo-splash-screen`, `react-native-screens`, `@types/react` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 532 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AppProviders.tsx`, `Text`, `FONTS`, `BirthdaySurprise.tsx`, `MenuEditScreen.tsx`, `common/index.ts`, `RADIUS`, `ReminderListScreen.tsx`, `theme/index.ts`, `ProfileEditScreen.tsx`, `package.json`, `GoalDetailScreen.tsx`, `ExpenseFormScreen.tsx`, `PassiveIncomeListScreen.tsx`, `ProfileScreen.tsx`, `BackButton`, `DateInput.tsx`, `formatCurrency`, `DataScreen.tsx`, `COLORS`, `SPACING`, `InvestmentListScreen.tsx`, `InvestmentFormScreen.tsx`, `ReportScreen.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **What connects `babel-preset-expo`, `expo-dev-client`, `expo-splash-screen` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TAD — ForgeOS Project` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `AppProviders.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05426356589147287 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react` to `AppProviders.tsx`, `Text`, `FONTS`, `BirthdaySurprise.tsx`, `MenuEditScreen.tsx`, `common/index.ts`, `RADIUS`, `ReminderListScreen.tsx`, `theme/index.ts`, `ProfileEditScreen.tsx`, `package.json`, `GoalDetailScreen.tsx`, `ExpenseFormScreen.tsx`, `PassiveIncomeListScreen.tsx`, `ProfileScreen.tsx`, `BackButton`, `DateInput.tsx`, `formatCurrency`, `DataScreen.tsx`, `COLORS`, `SPACING`, `InvestmentListScreen.tsx`, `InvestmentFormScreen.tsx`, `ReportScreen.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `prd-phase-3-local-financial-ai-assistant.md` be split into smaller, more focused modules?**
  _Cohesion score 0.041666666666666664 - nodes in this community are weakly interconnected._