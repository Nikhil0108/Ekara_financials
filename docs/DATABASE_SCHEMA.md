# Ekara Database Schema

## `users`
- `id`: PK
- `email`: string, unique
- `password`: string (bcrypt)
- `basicInfo`: JSONB → { name, age, income, city, phone }
- `monthlyExpenses`: JSONB → { rent, groceries, ... }
- `familyInfo`: JSONB → { maritalStatus, childrenCount }
- `riskProfile`: JSONB → { riskTolerance, investmentHorizon }
- `onboardingComplete`: boolean

## `assets`
- `id`, `userId` → FK
- `name`, `value`, `type` (Savings, MF, Property)

## `liabilities`
- `id`, `userId`
- `name`, `amount`, `emi`, `interestRate`

## `bills`
- `id`, `userId`
- `name`, `amount`, `dueDate`, `status`

## `goals`
- `id`, `userId`
- `name`, `targetAmount`, `currentAmount`, `deadline`, `status`

## `expenses`
- `id`, `userId`
- `name`, `amount`, `category`, `date`, `location`

## `behavior_tracking`
- `id`, `userId`
- `date`, `type`, `category`, `amount`, `pattern`

## `products`
- `id`
- `name`, `category`, `provider`
- `minAge`, `maxAge`, `minIncome`
- `eligibleCities`: JSONB
- `discountCity`: JSONB → { "Bangalore": 0.2 }

## `leads`
- `id`, `userId`
- `name`, `email`, `phone`, `city`, `productName`, `locationDiscountApplied`