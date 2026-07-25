# CafeX OS · Unified Data + Intelligence Engine

A comprehensive restaurant management and intelligence system for a high-end omakase + table service establishment.

## Project Overview

CafeX OS is a unified platform for:
- **Menu Engineering**: 14-course apple-focused tasting menu with 15+ apple varieties
- **Financial Intelligence**: Real-time cost analysis, pricing, waste recovery
- **Operations Management**: Staff scheduling, equipment tracking, prep workflows
- **Inventory & Sourcing**: Ingredient tracking, supplier relationships, waste-to-retail
- **Core Registry**: Single source of truth for all operational entities

## Architecture

```
cafex/
├── index.html              # Main entry point
├── README.md               # This file
├── css/
│   ├── base.css           # Global reset, variables, base styles
│   ├── layout.css         # Navigation, wrapper, grid systems
│   ├── components.css     # Cards, tables, badges, forms
│   └── responsive.css     # Media queries
├── js/
│   ├── app.js             # Main application initialization
│   ├── data.js            # Global app data store (single source of truth)
│   ├── registry.js        # Core Registry logic and relationships
│   ├── search.js          # Global search functionality
│   ├── compute.js         # Financial & operational calculations
│   └── views/
│       ├── dashboard.js
│       ├── menu.js
│       ├── operations.js
│       ├── analysis.js
│       ├── inventory.js
│       ├── recipes.js
│       ├── production.js
│       ├── ingredients.js
│       ├── settings.js
│       ├── intelligence.js
│       └── registry.js
└── docs/
    ├── API.md             # Data structure documentation
    ├── ARCHITECTURE.md    # System design and relationships
    └── DEVELOPMENT.md     # Setup and contribution guide
```

## Key Features

### 1. Executive Dashboard
- Real-time P&L and profitability metrics
- Break-even analysis (omakase vs. table service)
- Waste recovery and retail revenue tracking
- Staff utilization overview

### 2. Menu Management
- 14 courses across 5 phases (Essence → Fire → Preservation → Intensity → Sweet)
- 15 apple varieties (commercial, heritage, origin-ground, specialty)
- Comprehensive recipe cards with techniques, allergens, costs
- Dynamic pricing per service type

### 3. Operations & Labour
- Hybrid omakase counter + table service model
- 11-person team structure (BOH + FOH)
- Editable staffing counts and rates
- Equipment inventory by station

### 4. Intelligence Layer
- **Cost Engine**: Per-course recipe & plate costs
- **Labour Intelligence**: Prep/assembly time tracking
- **Ingredient Economics**: Cost-to-revenue mapping
- **Waste Recovery Matrix**: Waste-to-retail product linkage
- **Production Dependencies**: Course → Prep → Equipment relationships
- **AI Readiness**: Module-by-module automation tracking

### 5. Zero-Waste Retail
- 11 retail products derived from waste streams
- Dynamic pricing and unit tracking
- Waste-to-revenue conversion metrics

### 6. Core Registry
- Single source of truth for all entities
- Ingredient, course, equipment, role, supplier, retail, preparation tracking
- Relational navigation (click to explore dependencies)
- Live search and filtering

## Getting Started

### Installation

```bash
git clone https://github.com/atifnaeem1-creator/cafex.git
cd cafex
```

### Running Locally

Simply open `index.html` in a modern web browser:

```bash
open index.html
```

Or use a local server:

```bash
python -m http.server 8000
# Visit http://localhost:8000
```

### Browser Requirements

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Data Model

### Core Entities

- **Ingredients**: Apple varieties with cost, origin, waste factor
- **Courses**: Menu items linked to ingredients, techniques, phases
- **Preparations**: Intermediate prep items (ferments, confits, dehydrations)
- **Equipment**: Kitchen assets organized by station
- **Roles**: Staff positions with counts and hourly rates
- **Retail Products**: Waste-derived products for commercial sale
- **Suppliers**: Ingredient sources with regional data
- **Inventory**: Real-time stock tracking by ingredient
- **Knowledge Modules**: Intelligence layer components (cost, labour, risk, etc.)

### Relationships

- Ingredients → Suppliers (many-to-one)
- Ingredients → Courses (many-to-many)
- Ingredients → Preparations (many-to-many)
- Courses → Preparations (one-to-many)
- Preparations → Roles (many-to-one)
- Equipment → Stations (many-to-one)
- Retail Products → Waste Sources (many-to-one)

## Financial Model

### Revenue

- **Omakase**: 7 seats × SAR 285 = SAR 1,995/service
- **Table Service**: 15 seats × SAR 190 = SAR 2,850/service
- **Retail**: ~SAR 600/day (11 products from waste streams)
- **Daily Total**: ~SAR 5,445 (100% capacity)

### Costs

- **Ingredient Cost**: ~SAR 1,204 (per 22 covers)
- **Labour**: ~SAR 3,075/day (11 staff)
- **Utilities & Overhead**: ~SAR 375/day
- **Retail Costs**: ~SAR 150/day
- **Total Daily Cost**: ~SAR 4,804
- **Daily Profit**: ~SAR 641 (100% capacity)
- **Annual Profit**: ~SAR 160,250 (5 days/week, 50 weeks/year)

### Break-Even

~13 covers needed to break even:
- 7 omakase + 6 table
- Or 7 omakase only + retail revenue

## Configuration

All settings are **live and persistent** within the session:

- Portion sizes per course
- Pricing (omakase, table, retail)
- Capacity (covers/day, seats)
- Labour rates and counts
- Retail quantities

Changes propagate instantly across all views.

## Waste Recovery

**18% total waste allocation** converts to retail revenue:

- Peels → **Peel Crisps** (SAR 28/bag)
- Trim & Bruising → **Compote** (SAR 45/jar)
- Cores → **Pectin Syrup** (SAR 38/bottle)
- Juice Pulp → **Ice Cream** (SAR 52/cup)
- Brine → **Fermented Drink** (SAR 34/bottle)
- Dehydrated Scrap → **Ginger Shrub** (SAR 15/bottle)

**Waste Recovery Rate**: ~65% of waste inputs generate retail revenue.

## Development

### Adding a New View

1. Create `js/views/your-view.js`
2. Export a `render()` function
3. Add button to nav in `index.html`
4. Import and call in `app.js`

### Modifying Data

All operational data lives in `js/data.js`. Edit the `appData` object to update:
- Ingredients and costs
- Course recipes
- Staffing structure
- Equipment inventory
- Retail products

### Extending Intelligence

Add new knowledge modules to `appData.knowledgeModules` array. They automatically:
- Appear in the Intelligence view
- Show in the AI Readiness matrix
- Link to relevant operational data

## Performance Notes

- **Single Page Application** (SPA): All rendering client-side
- **No external dependencies**: Pure vanilla JavaScript
- **Responsive Design**: Optimized for desktop, tablet, mobile
- **Real-time Calculations**: All metrics compute instantly on data changes

## Future Enhancements

- [ ] Backend API integration (Node.js / Python)
- [ ] PostgreSQL for persistent data storage
- [ ] User authentication and multi-location support
- [ ] Historical data and analytics dashboard
- [ ] Supplier integration APIs
- [ ] POS system integration
- [ ] Staff scheduling calendar
- [ ] Real-time inventory sync from IoT sensors
- [ ] AI recommendations for menu optimization

## License

Private / Proprietary

## Contact

Built by [Atif Naeem](https://github.com/atifnaeem1-creator) · CafeX OS 2025
