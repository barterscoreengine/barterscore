# Contributing to BarterScore Engine

Thank you for your interest in contributing to the **BarterScore Engine**, an open-source, deterministic, cross-platform mathematical engine for physical barter valuation in crisis and civil collapse scenarios.

Before submitting an issue, pull request, dataset expansion, or localization pack, please read and comply with all engineering, scientific, and legal governance rules set forth in this document.

---

## 1. Licensing & Contribution Terms

In accordance with Section 5 of the **Apache License, Version 2.0**, any contribution, code patch, mathematical refinement, item dataset entry, or localization dictionary intentionally submitted to this repository is licensed under the exact same terms as the project itself (**Apache License 2.0**), without any additional terms or conditions.

---

## 2. Repository Language Standard

- **Codebase & Governance Language:** All variable names, function identifiers, JSDoc annotations, semantic item slugs (`id`), category keys, folder/file names, commit messages, pull request descriptions, and root documentation must be written strictly in **English (`en-US`)**.
- **File Naming Convention:** All source code and data files must use strictly lowercase `snake_case` (e.g., `barter_engine.js`, `items_core.js`) to prevent case-sensitivity failures across Windows (NTFS), macOS (APFS), and Linux/BSD (ext4/ZFS).

---

## 3. Architectural & Engineering Constraints

### 3.1. Zero Dependencies & Offline-First (`file://` Protocol)
- The core engine, validator, datasets, and locales must be written in pure **Vanilla JavaScript (ES6+)** with comprehensive JSDoc type definitions.
- **No Runtime Build Requirement:** Do not introduce code into `src/*.js`, `data/*.js`, or `locales/*.js` that requires Node.js, npm packages, bundlers, or local HTTP servers to run.
- **UMD Pattern Mandatory:** Every `.js` module must attach its exports safely to `window.BarterCore = window.BarterCore || {}` for direct local `<script src="...">` loading over `file://` AND conditionally export via CommonJS (`module.exports`) and ES Modules.

### 3.2. Scientific Standardization of Items & Essential Services (Zero Commercial Brands)
- **Strict Prohibition of Trademarks:** Never use commercial brand names in item IDs, tags, or localization files (e.g., never use *"Tylenol"*, *"Advil"*, *"BIC"*, *"Duracell"*, or *"Duct Tape"*).
- **International Standards Across All 9 Canonical Categories:**
  - **Pharmaceuticals (`cat_pharma_essential`) & Trauma/Hygiene (`cat_trauma_hygiene`):** Use World Health Organization (WHO) International Nonproprietary Names (**INN**), WHO EML ATC codes, and CoTCCC/Sphere WASH specifications specifying active ingredient, dosage concentration, and physical form (e.g., `paracetamol_500mg_tablet`, `amoxicillin_500mg_capsule`).
  - **Batteries, Power, Tools & Comms (`cat_tools_energy_comms`) & Water/Fire/Shelter (`cat_water_fire_shelter`):** Use **IEC / ANSI / ISO / MIL-STD / NIOSH** nomenclature (e.g., `battery_alkaline_lr6_aa_1_5v_unit`, `battery_lithium_ion_18650_3_7v_3000mah_unit`).
  - **Foods & Condiments (`cat_staple_foods`, `cat_critical_nutrition`, `cat_spices_morale`) & Store of Value (`cat_store_of_value`):** Use **Codex Alimentarius (FAO/WHO)**, **USDA FoodData Central**, **ISTA**, and **LBMA / ISO 4217** descriptors (e.g., `rice_white_polished_raw_1000g`, `silver_bullion_999_fine_1_troy_oz_31_1g`).
  - **Essential Human Services & Specialized Labor (`cat_essential_services`, Items `101–128`):** Standardize procedures, shifts, and technical instruction under **WHO IMEESC / IMPAC**, **Sphere WASH**, **ILO ISCO-08 / ISO 8996**, **IEEE / ETSI / IPC-7711**, and **UNESCO ISCED / ISO 17100**, calibrating marginal per-procedure consumable/wear burdens (`weight_kg`, `volume_liters`), Equivalent Energy Base (`EEB`), and effective outcome durability (`lifecycle_units`).
- **Atomic Unit of Consumption:** Every item or service must be normalized to a single atomic unit (`1 tablet`, `1 battery cell`, `1 roll`, `1 bottle 100ml`, `1 package 1000g`, `1 clinical procedure`, `1 4-hour shift`) and explicitly declare `is_divisible` (`boolean`), `sub_units` (`number`), and `unit_measure` (`"g"`, `"ml"`, or `"un"`).
- **Category-Isolated Operational Short Codes (`short_code`):** Items may declare an optional, unique 2–4 character alphanumeric `short_code` (`/^[A-Za-z][A-Za-z0-9]{1,3}$/`) using the 9 category-isolated prefixes (`F` for staple foods, `N` for critical nutrition, `C` for condiments/spices/morale, `M` for essential medicines, `H` for trauma/hygiene, `W` for water/fire/shelter, `T` for tools/energy/comms, `V` for store of value/seeds, and `S` for essential human services) to streamline VHF/UHF radio and paper ledger operations without cross-category numbering collisions.

### 3.3. Localization & Non-Literal Translation Standard
- Language files live inside `locales/[lang].js` using IETF BCP 47 identifiers (`en-US`, `pt-BR`, `es-ES`, `fr-FR`, `ru-RU`, `sw-KE`, `ar-SA`, `zh-Hans`).
- **No Literal Machine Translations:** Translators must use authentic regulatory, medical, and commercial nomenclature recognized by native speakers in each jurisdiction (`USP / WHO INN` for `en-US`, `ANVISA / DCB & TBCA / TACO` for `pt-BR`, `AEMPS / DOE & CAE` for `es-ES`, `ANSM / DCI & ANSES Table Ciqual / AFNOR` for `fr-FR`, `МНН / ГРЛС Минздрава РФ (ГФ РФ XV) & ГОСТ` for `ru-RU`, `WHO INN / KEML-PPB & KEBS / KFCT` for `sw-KE`, `WHO INN / SFDA & SASO / GSO` for `ar-SA`, and `Chinese Pharmacopoeia ChP & GB` for `zh-Hans`).

### 3.4. Immutability of the Core Formula & Two-Tier Audit Governance
- **Mathematical & Canonical Catalog Immutability:** Pull requests that alter the core mathematical constants or equations in `src/barter_engine.js` or overwrite the immutable Tier 1 Reference Catalog (`Items 001–128` in `data/items_core.js` and `audit_sources/`) without peer-reviewed justification will be rejected.
- **Two-Tier Audit Requirement (`Items 129+`):** Any community or regional item expansion (`Item 129+`) must be documented in the Tier 2 Custom/Regional User Audit Ledger (`Section 4` of `audit_sources/OFFLINE_AUDIT_DOSSIER.md` and/or `window.BarterCore.AuditSources.registerCustomAuditSource`).
- **Automated Schema & Locale Validation:** All dataset and localization contributions must pass `window.BarterCore.Validator.validateDataset()` and `window.BarterCore.Validator.validateLocale()` (`npm test` / `npm run lint`) with zero errors and zero warnings before submission.
