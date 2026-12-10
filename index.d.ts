/**
 * @fileoverview Official TypeScript Type Declarations for BarterScore Engine (@barterscoreengine/barterscore)
 * @author Erisson Marques (https://github.com/erissontech)
 * @license Apache-2.0
 * @version 1.1.0
 */

export type CategorySlug =
  | 'cat_staple_foods'
  | 'cat_critical_nutrition'
  | 'cat_spices_morale'
  | 'cat_pharma_essential'
  | 'cat_trauma_hygiene'
  | 'cat_water_fire_shelter'
  | 'cat_tools_energy_comms'
  | 'cat_store_of_value'
  | 'cat_essential_services';

export type UnitMeasure = 'g' | 'ml' | 'un';

export type CrisisScenarioId = 'baseline' | 'acute_collapse' | 'economic_reconstruction' | (string & {});

export type SupportedLocaleCode = 'en-US' | 'pt-BR' | 'es-ES' | 'fr-FR' | 'ru-RU' | 'sw-KE' | 'ar-SA' | 'zh-Hans' | (string & {});

export interface NutritionProperties {
  pct_kcal_protein: number;
  pct_kcal_fat: number;
  pct_kcal_added_sugar: number;
  high_vit_c: boolean;
  high_sodium_potassium: boolean;
  high_calcium_iron: boolean;
}

export interface BarterItem extends NutritionProperties {
  id: string;
  short_code?: string;
  category: CategorySlug;
  is_food: boolean;
  is_divisible: boolean;
  sub_units: number;
  unit_measure: UnitMeasure;
  energy_or_utility_base: number;
  weight_kg: number;
  volume_liters: number;
  lifecycle_units: number;
  cost_of_prep: number;
  psychological_factor: number;
  fragility_index: number;
  nutrition?: NutritionProperties;
  tags: string[];
}

export interface NutritionalIndexBreakdown {
  nutritional_index: number;
  macro_factor: number;
  micro_factor: number;
  unclamped_value: number;
  is_food: boolean;
}

export interface ContextModifierBreakdown {
  mec: number;
  scenario_id: string;
  category_multiplier: number;
  tag_multiplier: number;
  applied_tags: Array<{ tag: string; multiplier: number }>;
}

export interface StructuredContextModifiers {
  category_multipliers?: Record<string, number>;
  tag_multipliers?: Record<string, number>;
  direct_multiplier?: number;
  [flatTag: string]: number | Record<string, number> | undefined;
}

export type ContextModifiersInput = Record<string, number> | StructuredContextModifiers;

export interface EvaluationOptions {
  current_lifecycle_remaining?: number;
  remainingDays?: number;
  scenario?: CrisisScenarioId;
  crisisPhase?: CrisisScenarioId;
  contextModifiers?: ContextModifiersInput;
  includeServicesInChange?: boolean;
}

export interface EvaluationReport {
  item_id: string;
  category: CategorySlug;
  scenario_id: string;
  nutritional_index: number;
  base_score: number;
  nominal_base_score: number;
  context_modifier: number;
  final_score: number;
  lifecycle_nominal: number;
  lifecycle_effective: number;
  depreciation_pct: number;
  is_expired: boolean;
}

export interface CatalogScenarioSnapshot {
  final_score: number;
  context_modifier: number;
  sub_unit_score: number | null;
}

export interface EvaluatedCatalogEntry {
  id: string;
  short_code?: string | null;
  category: CategorySlug;
  category_name: string;
  name: string;
  description: string;
  is_food: boolean;
  is_divisible: boolean;
  sub_units: number;
  unit_measure: UnitMeasure;
  energy_or_utility_base: number;
  weight_kg: number;
  volume_liters: number;
  lifecycle_units: number;
  cost_of_prep: number;
  psychological_factor: number;
  fragility_index: number;
  nutritional_index: number;
  base_score: number;
  active_scenario: string;
  final_score: number;
  context_modifier: number;
  sub_unit_score: number | null;
  scenarios: {
    baseline: CatalogScenarioSnapshot;
    acute_collapse: CatalogScenarioSnapshot;
    economic_reconstruction: CatalogScenarioSnapshot;
  };
}

export interface TradeOptions {
  scenario?: CrisisScenarioId;
  crisisPhase?: CrisisScenarioId;
  locale?: SupportedLocaleCode;
  localizeWarnings?: boolean;
  offerRemainingDays?: number;
  offer_lifecycle_remaining?: number;
  current_lifecycle_remaining?: number;
  requestRemainingDays?: number;
  request_lifecycle_remaining?: number;
  contextModifiers?: ContextModifiersInput;
}

export interface TradeConfigObject extends TradeOptions {
  offerItem?: BarterItem | string;
  offerItemId?: string;
  offer_item_id?: string;
  offerQuantity?: number;
  offer_quantity?: number;
  requestItem?: BarterItem | string;
  requestItemId?: string;
  request_item_id?: string;
}

export interface TradeImbalanceReport {
  has_imbalance: boolean;
  is_target_indivisible?: boolean;
  exact_quantity?: number;
  rounded_quantity?: number;
  value_delta_points: number;
  imbalance_percentage: number;
  imbalance_direction: 'balanced' | 'surplus' | 'deficit';
  severity: 'none' | 'low' | 'moderate' | 'high';
  message: string;
}

export interface TradeSimulationResult {
  is_executable: boolean;
  reason?: string;
  scenario_id: string;
  exchangeRate: number;
  exactUnitsPossible: number;
  recommendedUnits: number;
  tradeImbalanceWarning: string | null;
  exchange_rate_1_to_x: number;
  offer: {
    item_id: string;
    is_divisible?: boolean;
    requested_input_quantity?: number;
    quantity: number;
    sub_units_total?: number;
    unit_measure?: UnitMeasure;
    unit_score: number;
    total_score: number;
    lifecycle_effective?: number;
    depreciation_pct?: number;
  };
  request: {
    item_id: string;
    is_divisible?: boolean;
    exact_quantity: number;
    recommended_quantity: number;
    recommended_sub_units?: number;
    unit_measure?: UnitMeasure;
    unit_score: number;
    executed_total_score?: number;
    lifecycle_effective?: number;
    depreciation_pct?: number;
  };
  trade_imbalance: TradeImbalanceReport;
}

export interface ChangeOptionEntry {
  item_id: string;
  short_code?: string | null;
  category: CategorySlug;
  is_divisible: boolean;
  is_primary: boolean;
  unit_measure: UnitMeasure;
  sub_units_per_pack: number;
  unit_score: number;
  exact_units: number;
  recommended_units: number;
  recommended_sub_units: number;
  settled_score: number;
  residual_pct: number;
}

export interface ChangeOptionsReport {
  delta_points: number;
  primary_options: ChangeOptionEntry[];
  all_viable_options: ChangeOptionEntry[];
  divisible_count: number;
  indivisible_unit_count: number;
}

export interface BarterEngineConstructorOptions {
  items?: BarterItem[];
  locales?: Record<string, LocaleDictionary>;
  locale?: SupportedLocaleCode;
  activeLocale?: SupportedLocaleCode;
  crisisPhase?: CrisisScenarioId;
  scenario?: CrisisScenarioId;
}

export interface RegisterCustomItemsOptions {
  mode?: 'merge' | 'replace';
  strict?: boolean;
}

export interface RegisterCustomItemsReport {
  success: boolean;
  mode: 'merge' | 'replace';
  registered_count: number;
  total_registry_size: number;
  validation_report: ValidationReport | null;
}

export declare class BarterEngine {
  static readonly VERSION: string;
  static readonly MATH_CONSTANTS: Readonly<Record<string, number | string>>;
  static readonly DEFAULT_CONTEXT_SCENARIOS: Readonly<Record<string, unknown>>;

  constructor(options?: BarterEngineConstructorOptions);

  evaluateItem(itemOrId: BarterItem | string, options?: EvaluationOptions): EvaluationReport;
  evaluateCatalog(options?: {
    category?: CategorySlug;
    locale?: SupportedLocaleCode;
    scenario?: CrisisScenarioId;
    contextModifiers?: ContextModifiersInput;
  }): EvaluatedCatalogEntry[];
  calculateTrade(config: TradeConfigObject): TradeSimulationResult;
  calculateTrade(
    offerItemOrId: BarterItem | string,
    offerQuantity: number,
    requestItemOrId: BarterItem | string,
    options?: TradeOptions
  ): TradeSimulationResult;
  calculateChangeOptions(deltaPoints: number, options?: EvaluationOptions): ChangeOptionsReport;
  registerCustomItems(customItems: BarterItem[], options?: RegisterCustomItemsOptions): RegisterCustomItemsReport;
  registerLocale(localeCode: string, dictionary: LocaleDictionary): boolean;
  registerContextScenario(
    scenarioId: string,
    config: { category_multipliers?: Record<string, number>; tag_multipliers?: Record<string, number> }
  ): { id: string; category_multipliers: Record<string, number>; tag_multipliers: Record<string, number> };
  unregisterContextScenario(scenarioId: string): boolean;
  setLocale(localeCode: SupportedLocaleCode): string;
  getLocale(): string;
  setCrisisPhase(phaseId: CrisisScenarioId): string;
  getCrisisPhase(): string;
  translate(slug: string, field?: 'name' | 'description', localeCode?: SupportedLocaleCode): string;
  getItemById(itemId: string): BarterItem | null;
  getItems(category?: CategorySlug): BarterItem[];
  getAvailableScenarios(): string[];
  calculateNutritionalIndex(item: BarterItem): number;
  calculateNutritionalIndexDetailed(item: BarterItem): NutritionalIndexBreakdown;
  calculateBaseScore(
    item: BarterItem,
    options?: { current_lifecycle_remaining?: number; remainingDays?: number }
  ): number;
  calculateContextModifier(
    item: BarterItem,
    scenarioId?: CrisisScenarioId,
    customModifiers?: ContextModifiersInput
  ): number;
  calculateContextModifierDetailed(
    item: BarterItem,
    scenarioId?: CrisisScenarioId,
    customModifiers?: ContextModifiersInput
  ): ContextModifierBreakdown;

  static clamp(value: number, min: number, max: number): number;
  static calculateNutritionalIndex(item: BarterItem): number;
  static calculateNutritionalIndexDetailed(item: BarterItem): NutritionalIndexBreakdown;
  static calculateBaseScore(
    item: BarterItem,
    options?: { current_lifecycle_remaining?: number; remainingDays?: number }
  ): number;
  static calculateContextModifier(
    item: BarterItem,
    scenarioId?: CrisisScenarioId,
    customModifiers?: ContextModifiersInput
  ): number;
  static calculateContextModifierDetailed(
    item: BarterItem,
    scenarioId?: CrisisScenarioId,
    customModifiers?: ContextModifiersInput
  ): ContextModifierBreakdown;
  static evaluateItem(itemOrId: BarterItem | string, options?: EvaluationOptions): EvaluationReport;
  static evaluateCatalog(options?: {
    category?: CategorySlug;
    locale?: SupportedLocaleCode;
    scenario?: CrisisScenarioId;
    contextModifiers?: ContextModifiersInput;
  }): EvaluatedCatalogEntry[];
  static calculateTrade(config: TradeConfigObject): TradeSimulationResult;
  static calculateTrade(
    offerItemOrId: BarterItem | string,
    offerQuantity: number,
    requestItemOrId: BarterItem | string,
    options?: TradeOptions
  ): TradeSimulationResult;
  static calculateChangeOptions(deltaPoints: number, options?: EvaluationOptions): ChangeOptionsReport;
  static registerCustomItems(customItems: BarterItem[], options?: RegisterCustomItemsOptions): RegisterCustomItemsReport;
  static registerContextScenario(
    scenarioId: string,
    config: { category_multipliers?: Record<string, number>; tag_multipliers?: Record<string, number> }
  ): { id: string; category_multipliers: Record<string, number>; tag_multipliers: Record<string, number> };
  static unregisterContextScenario(scenarioId: string): boolean;
  static registerLocale(localeCode: string, dictionary: LocaleDictionary): boolean;
  static setLocale(localeCode: SupportedLocaleCode): string;
  static getLocale(): string;
  static setCrisisPhase(phaseId: CrisisScenarioId): string;
  static getCrisisPhase(): string;
  static translate(slug: string, field?: 'name' | 'description', localeCode?: SupportedLocaleCode): string;
  static getItemById(itemId: string): BarterItem | null;
  static getItems(category?: CategorySlug): BarterItem[];
  static getAvailableScenarios(): string[];
}

export interface ValidationReport {
  is_valid: boolean;
  errors: string[];
  warnings: string[];
  item_id?: string;
  locale_code?: string;
  total_items?: number;
  valid_items?: number;
  invalid_items?: number;
  item_reports?: ValidationReport[];
  item_count?: number;
}

export interface LocaleValidationOptions {
  referenceLocale?: LocaleDictionary | false;
}

export interface ValidatorNamespace {
  readonly VERSION: string;
  readonly VALID_CATEGORIES: ReadonlyArray<CategorySlug>;
  readonly VALID_SCENARIOS: ReadonlyArray<CrisisScenarioId>;
  readonly VALID_UNIT_MEASURES: ReadonlyArray<UnitMeasure>;
  readonly SUPPORTED_LOCALES: ReadonlyArray<SupportedLocaleCode>;
  readonly BOUNDS: Readonly<Record<string, number>>;
  readonly PROHIBITED_BRAND_TERMS: ReadonlyArray<string>;
  readonly LOCALE_PROHIBITED_BRAND_TERMS: ReadonlyArray<string>;
  validateItem(item: unknown): ValidationReport;
  validateDataset(items: unknown[]): ValidationReport;
  validateLocale(
    localeCodeOrObj: string | LocaleDictionary,
    localeObjOrReferenceItems?: LocaleDictionary | BarterItem[] | string,
    referenceItemsOrLocaleCode?: BarterItem[] | string | LocaleValidationOptions,
    options?: LocaleValidationOptions
  ): ValidationReport;
}

export interface LocaleDictionary {
  meta?: {
    code: string;
    name: string;
    native_name: string;
    direction?: 'ltr' | 'rtl';
    standard?: string;
    locale?: string;
    language_name?: string;
    standard_reference?: string;
  };
  categories: Record<string, { name: string; description: string }>;
  scenarios: Record<string, { name: string; description: string }>;
  tags?: Record<string, { name: string }>;
  ui: Record<string, string>;
  items: Record<string, { name: string; description: string }>;
}

export interface CustomAuditSourceEntry {
  index: number;
  id: string;
  category: CategorySlug;
  source_code: string;
  baseline_note: string;
}

export interface AuditSourcesNamespace {
  VERSION: string;
  REGISTRY_VERSION?: string;
  LINK_ROT_PROTOCOL?: Readonly<Record<string, unknown>>;
  LINK_ROT_RESILIENCE_PROTOCOL: Readonly<Record<string, unknown>>;
  FUNDAMENTAL_UNIT_DEFINITION: Readonly<Record<string, unknown>>;
  GRANULAR_DECIMAL_RUBRIC: Readonly<Record<string, unknown>>;
  VERIFIED_EMPIRICAL_RECORDS: Readonly<Record<string, unknown>>;
  COMPLETE_100_ITEM_TRACEABILITY_MATRIX: ReadonlyArray<Record<string, unknown>>;
  ESSENTIAL_SERVICES_TRACEABILITY_MATRIX: ReadonlyArray<Record<string, unknown>>;
  COMPLETE_120_ITEM_TRACEABILITY_MATRIX: ReadonlyArray<Record<string, unknown>>;
  COMPLETE_128_ITEM_TRACEABILITY_MATRIX: ReadonlyArray<Record<string, unknown>>;
  CUSTOM_USER_AUDIT_SOURCES: CustomAuditSourceEntry[];
  registerCustomAuditSource(entry: CustomAuditSourceEntry): CustomAuditSourceEntry;
  getCustomAuditSources(): CustomAuditSourceEntry[];
}

export declare const VERSION: string;
export declare const SUPPORTED_LOCALES: ReadonlyArray<SupportedLocaleCode>;
export declare const Validator: ValidatorNamespace;
export declare const ItemsCore: BarterItem[];
export declare const AuditSources: AuditSourcesNamespace;
export declare const Locales: Readonly<Record<'en-US' | 'pt-BR' | 'es-ES' | 'fr-FR' | 'ru-RU' | 'sw-KE' | 'ar-SA' | 'zh-Hans', LocaleDictionary>>;

