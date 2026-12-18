/* EcoPark Africa · private project dashboard (EN/FR). Data lives in Supabase, protected by row level security. */
(() => {
"use strict";

// ------------------------------------------------------------------ language
const L = {
en: {
  login_sub: "Project dashboard", email: "Email", password: "Password", sign_in: "Sign in", sign_out: "Sign out",
  bad_login: "Email or password not recognised.", not_member: "This account has no access to the dashboard yet.",
  not_configured: "The dashboard is not connected to its database yet.", period: "Period", all_time: "All time",
  tab_overview: "Overview", tab_finance: "Funding & spending", tab_land: "Land", tab_fish: "Fish farm", tab_aquaponics: "Aquaponics",
  tab_agro: "Agroforestry", tab_honey: "Apiculture", tab_sales: "Sales", tab_inventory: "Inventory", tab_tasks: "Tasks & equipment",
  tab_reports: "Reports", tab_settings: "Forecast & settings",
  add: "Add", edit: "Edit", delete: "Delete", save: "Save", cancel: "Cancel", confirm_delete: "Delete this record?", saved: "Saved",
  deleted: "Deleted", error: "Something went wrong", no_records: "No records yet", total: "Total", actions: "",
  yes: "Yes", no: "No", loading: "Loading…",
  // overview
  ov_title: "Project overview", ov_sub: "Funding, spending and revenue across the whole EcoPark Africa project.",
  k_funding: "Funds received", k_spent: "Total spent", k_balance: "Funds available", k_revenue: "Revenue", k_result: "Operating result",
  k_invest: "Investment", k_running: "Running costs", k_promised: "Promised, not received", k_fish_in: "Fish in tanks",
  k_next_harvest: "Next harvest", k_harvest_kg: "Fish harvested", k_hives: "Occupied hives", k_trees: "Trees planted",
  spend_by_area: "Spending by area", monthly: "Month by month", alerts: "Alerts", no_alerts: "Nothing needs your attention.",
  budget_vs_actual: "Budget against actual", budget: "Budget", actual: "Actual", left: "Left", used: "Used",
  income: "Revenue", spending: "Spending", funding_in: "Funding",
  forecast_sales: "Forecast fish sales", actual_sales: "Actual sales",
  // finance
  fin_title: "Funding & spending", fin_sub: "Every franc in and out of the project. Amounts in FCFA.",
  funding: "Funding received", expenses: "Spending", budgets: "Budgets",
  // land
  land_title: "Land", land_sub: "Plots, purchases, fees and title documents.", land_plots: "Land plots", k_land_area: "Total area", k_land_cost: "Land cost incl. fees",
  // fish
  fish_title: "Fish farm", fish_sub: "Tanks, batches, daily care, harvests.", tanks_now: "Tanks today", calendar: "Production calendar",
  batches: "Batches", fish_logs: "Daily log", weight_samples: "Weight samples", transfers: "Transfers", fish_harvests: "Fish harvests",
  empty_tank: "Empty", stocked: "Stocked", est_fish: "Est. fish", age: "Age", days: "days", exp_harvest: "Expected harvest",
  last_reading: "Last reading", ready: "Ready", growing: "Growing", nursery: "Nursery", growout: "Grow-out",
  cal_growing: "Stocking / growing", cal_harvest: "Harvest & restock", cal_empty: "Not stocked", cal_plan: "Forecast plan (no batches recorded yet)",
  fcr: "FCR", feed_used: "Feed used",
  // aquaponics
  aq_title: "Aquaponics", aq_sub: "Pilot beds, plantings, harvests and water tests.", beds: "Beds", plantings: "Plantings", crop_harvests: "Crop harvests", water_tests: "Water tests",
  // agro
  agro_title: "Agroforestry", agro_sub: "Cacao and fruit trees: plantings, survival and yields.", tree_plantings: "Tree plantings", tree_yields: "Yields",
  planted: "Planted", surviving: "Surviving", survival: "Survival",
  // honey
  honey_title: "Apiculture", honey_sub: "The 50 hives, inspections and honey harvests.", hives: "Hives", hive_inspections: "Inspections", honey_harvests: "Honey harvests",
  k_honey: "Honey harvested", avg_moisture: "Avg. moisture",
  // sales
  sales_title: "Sales", sales_sub: "Revenue from every activity.", sales: "Sales", k_pending: "Payments pending",
  // inventory
  inv_title: "Inventory", inv_sub: "Stock of feed, fingerlings, jars and supplies.", inventory_items: "Items", inventory_moves: "Stock movements",
  in_stock: "In stock", low: "Low", ok: "OK",
  // tasks
  tasks_title: "Tasks & equipment", tasks_sub: "What needs doing, and the borehole, pump and equipment log.", tasks: "Tasks", equipment_logs: "Equipment log",
  overdue: "Overdue",
  // reports
  rep_title: "Reports", rep_sub: "Summary for the selected period. Print it as PDF or export everything to Excel.",
  export_xlsx: "Export to Excel", print_pdf: "Print / PDF", rep_money: "Money", rep_production: "Production",
  // settings
  set_title: "Forecast & settings", set_sub: "Assumptions behind the forecasts, the revenue simulator and the change history.",
  simulator: "Fish revenue simulator", sim_price: "Selling price / kg", sim_survival: "Survival rate", sim_weight: "Average weight",
  sim_stock: "Fish stocked per tank", sim_month: "Gross sales per month", sim_year: "Gross sales per year (12 harvests)",
  sim_surplus: "Monthly surplus after running costs", forecast_settings: "Forecast assumptions", alert_settings: "Alert thresholds",
  audit: "Change history", who: "Who", what: "What", when: "When", start_date: "First grow-out stocking date",
  stock_per_tank: "Fish stocked per tank", survival_rate: "Survival (0–1)", target_weight_kg: "Target weight (kg)", cycle_months: "Months to harvest",
  price_per_kg: "Price per kg (FCFA)", feed_price_per_kg: "Feed price per kg (FCFA)", fingerling_price: "Fingerling price (FCFA)", fcr_s: "Feed conversion (FCR)",
  annual_opex: "Annual running costs (FCFA)", oxygen_min: "Oxygen min (mg/L)", temp_min: "Temperature min (°C)", temp_max: "Temperature max (°C)",
  ph_min: "pH min", ph_max: "pH max", deaths_pct_week: "Deaths alert (% of batch per week)", hive_inspection_days: "Inspect hives every (days)",
  harvest_warning_days: "Harvest warning (days before)", admin_only: "Only the administrator can change these.",
  // alerts
  a_oxygen: "Low oxygen in {t}: {v} mg/L", a_temp: "Water temperature in {t}: {v} °C", a_ph: "pH in {t}: {v}",
  a_deaths: "{n} deaths in {t} this week ({p}% of the batch)", a_harvest: "Batch {b} in {t} due for harvest on {d}",
  a_harvest_late: "Batch {b} in {t} was due for harvest on {d}", a_stock: "Low stock: {i} ({q} {u})", a_task: "Overdue task: {x} (due {d})",
  a_hive: "{n} hives not inspected for more than {d} days", a_promised: "{a} FCFA promised by {f} not yet received", a_unpaid: "{n} sales awaiting payment ({a} FCFA)",
  a_start: "Set the first stocking date in Forecast & settings to see the fish forecast.",
},
fr: {
  login_sub: "Tableau de bord du projet", email: "E-mail", password: "Mot de passe", sign_in: "Se connecter", sign_out: "Déconnexion",
  bad_login: "E-mail ou mot de passe non reconnu.", not_member: "Ce compte n’a pas encore accès au tableau de bord.",
  not_configured: "Le tableau de bord n’est pas encore relié à sa base de données.", period: "Période", all_time: "Toute la période",
  tab_overview: "Vue d’ensemble", tab_finance: "Financement & dépenses", tab_land: "Terrain", tab_fish: "Pisciculture", tab_aquaponics: "Aquaponie",
  tab_agro: "Agroforesterie", tab_honey: "Apiculture", tab_sales: "Ventes", tab_inventory: "Stocks", tab_tasks: "Tâches & équipements",
  tab_reports: "Rapports", tab_settings: "Prévisions & réglages",
  add: "Ajouter", edit: "Modifier", delete: "Supprimer", save: "Enregistrer", cancel: "Annuler", confirm_delete: "Supprimer cet enregistrement ?", saved: "Enregistré",
  deleted: "Supprimé", error: "Une erreur s’est produite", no_records: "Aucun enregistrement", total: "Total", actions: "",
  yes: "Oui", no: "Non", loading: "Chargement…",
  ov_title: "Vue d’ensemble du projet", ov_sub: "Financement, dépenses et recettes de l’ensemble du projet EcoPark Africa.",
  k_funding: "Fonds reçus", k_spent: "Total dépensé", k_balance: "Fonds disponibles", k_revenue: "Recettes", k_result: "Résultat d’exploitation",
  k_invest: "Investissements", k_running: "Frais de fonctionnement", k_promised: "Promis, non reçus", k_fish_in: "Poissons en bassin",
  k_next_harvest: "Prochaine récolte", k_harvest_kg: "Poisson récolté", k_hives: "Ruches occupées", k_trees: "Arbres plantés",
  spend_by_area: "Dépenses par domaine", monthly: "Mois par mois", alerts: "Alertes", no_alerts: "Rien ne demande votre attention.",
  budget_vs_actual: "Budget et réalisé", budget: "Budget", actual: "Réalisé", left: "Reste", used: "Utilisé",
  income: "Recettes", spending: "Dépenses", funding_in: "Financement",
  forecast_sales: "Ventes de poisson prévues", actual_sales: "Ventes réelles",
  fin_title: "Financement & dépenses", fin_sub: "Chaque franc qui entre et sort du projet. Montants en FCFA.",
  funding: "Financements reçus", expenses: "Dépenses", budgets: "Budgets",
  land_title: "Terrain", land_sub: "Parcelles, achats, frais et titres fonciers.", land_plots: "Parcelles", k_land_area: "Surface totale", k_land_cost: "Coût du terrain, frais inclus",
  fish_title: "Pisciculture", fish_sub: "Bassins, lots, suivi quotidien, récoltes.", tanks_now: "Bassins aujourd’hui", calendar: "Calendrier de production",
  batches: "Lots", fish_logs: "Suivi quotidien", weight_samples: "Pesées", transfers: "Transferts", fish_harvests: "Récoltes de poisson",
  empty_tank: "Vide", stocked: "Mis en charge", est_fish: "Poissons est.", age: "Âge", days: "jours", exp_harvest: "Récolte prévue",
  last_reading: "Dernière mesure", ready: "Prêt", growing: "En croissance", nursery: "Nurserie", growout: "Grossissement",
  cal_growing: "Mise en charge / croissance", cal_harvest: "Récolte & remise en charge", cal_empty: "Non chargé", cal_plan: "Plan prévisionnel (aucun lot enregistré)",
  fcr: "IC", feed_used: "Aliment utilisé",
  aq_title: "Aquaponie", aq_sub: "Bacs pilotes, plantations, récoltes et analyses d’eau.", beds: "Bacs", plantings: "Plantations", crop_harvests: "Récoltes", water_tests: "Analyses d’eau",
  agro_title: "Agroforesterie", agro_sub: "Cacaoyers et arbres fruitiers : plantations, survie et rendements.", tree_plantings: "Plantations d’arbres", tree_yields: "Rendements",
  planted: "Plantés", surviving: "Vivants", survival: "Survie",
  honey_title: "Apiculture", honey_sub: "Les 50 ruches, les visites et les récoltes de miel.", hives: "Ruches", hive_inspections: "Visites", honey_harvests: "Récoltes de miel",
  k_honey: "Miel récolté", avg_moisture: "Humidité moy.",
  sales_title: "Ventes", sales_sub: "Les recettes de chaque activité.", sales: "Ventes", k_pending: "Paiements en attente",
  inv_title: "Stocks", inv_sub: "Aliment, alevins, pots et fournitures.", inventory_items: "Articles", inventory_moves: "Mouvements de stock",
  in_stock: "En stock", low: "Bas", ok: "OK",
  tasks_title: "Tâches & équipements", tasks_sub: "Ce qu’il faut faire, et le suivi du forage, de la pompe et des équipements.", tasks: "Tâches", equipment_logs: "Suivi des équipements",
  overdue: "En retard",
  rep_title: "Rapports", rep_sub: "Synthèse de la période choisie. Imprimez en PDF ou exportez tout vers Excel.",
  export_xlsx: "Exporter vers Excel", print_pdf: "Imprimer / PDF", rep_money: "Finances", rep_production: "Production",
  set_title: "Prévisions & réglages", set_sub: "Hypothèses des prévisions, simulateur de recettes et historique des modifications.",
  simulator: "Simulateur de recettes poisson", sim_price: "Prix de vente / kg", sim_survival: "Taux de survie", sim_weight: "Poids moyen",
  sim_stock: "Poissons par bassin", sim_month: "Ventes brutes par mois", sim_year: "Ventes brutes par an (12 récoltes)",
  sim_surplus: "Excédent mensuel après frais", forecast_settings: "Hypothèses de prévision", alert_settings: "Seuils d’alerte",
  audit: "Historique des modifications", who: "Qui", what: "Quoi", when: "Quand", start_date: "Date de la première mise en charge",
  stock_per_tank: "Poissons par bassin", survival_rate: "Survie (0–1)", target_weight_kg: "Poids visé (kg)", cycle_months: "Mois avant récolte",
  price_per_kg: "Prix au kg (FCFA)", feed_price_per_kg: "Prix de l’aliment au kg (FCFA)", fingerling_price: "Prix d’un alevin (FCFA)", fcr_s: "Indice de conversion (IC)",
  annual_opex: "Frais annuels (FCFA)", oxygen_min: "Oxygène min (mg/L)", temp_min: "Température min (°C)", temp_max: "Température max (°C)",
  ph_min: "pH min", ph_max: "pH max", deaths_pct_week: "Alerte mortalité (% du lot par semaine)", hive_inspection_days: "Visiter les ruches tous les (jours)",
  harvest_warning_days: "Alerte récolte (jours avant)", admin_only: "Seul l’administrateur peut modifier ces valeurs.",
  a_oxygen: "Oxygène bas dans {t} : {v} mg/L", a_temp: "Température de l’eau dans {t} : {v} °C", a_ph: "pH dans {t} : {v}",
  a_deaths: "{n} morts dans {t} cette semaine ({p} % du lot)", a_harvest: "Le lot {b} du bassin {t} est à récolter le {d}",
  a_harvest_late: "Le lot {b} du bassin {t} devait être récolté le {d}", a_stock: "Stock bas : {i} ({q} {u})", a_task: "Tâche en retard : {x} (prévue le {d})",
  a_hive: "{n} ruches non visitées depuis plus de {d} jours", a_promised: "{a} FCFA promis par {f}, pas encore reçus", a_unpaid: "{n} ventes en attente de paiement ({a} FCFA)",
  a_start: "Indiquez la date de première mise en charge dans Prévisions & réglages pour voir les prévisions.",
}};

// option labels
const OPT = {
  area: {land: ["Land", "Terrain"], legal_admin: ["Legal & admin", "Juridique & administratif"], infrastructure: ["Construction & infrastructure", "Construction & infrastructures"],
         fish: ["Fish farm", "Pisciculture"], aquaponics: ["Aquaponics", "Aquaponie"], agroforestry: ["Agroforestry", "Agroforesterie"], honey: ["Apiculture", "Apiculture"],
         tourism: ["Tourism & wellness", "Tourisme & bien-être"], website_marketing: ["Website & marketing", "Site web & communication"], staff: ["Staff", "Personnel"], general: ["General", "Général"]},
  category: {land_purchase: ["Land purchase", "Achat de terrain"], legal_fees: ["Legal & notary fees", "Frais juridiques & notaire"], construction: ["Construction", "Construction"],
             materials: ["Materials", "Matériaux"], equipment: ["Equipment", "Équipement"], feed: ["Fish feed", "Aliment poisson"], fingerlings: ["Fingerlings", "Alevins"],
             seedlings: ["Seedlings & plants", "Plants"], staff: ["Staff & wages", "Personnel & salaires"], energy: ["Energy & fuel", "Énergie & carburant"],
             maintenance: ["Maintenance & repairs", "Entretien & réparations"], transport: ["Transport", "Transport"], supplies: ["Supplies", "Fournitures"],
             professional_services: ["Professional services", "Prestations"], marketing: ["Marketing", "Communication"], loan_repayment: ["Loan repayment", "Remboursement de prêt"], other: ["Other", "Autre"]},
  kind: {investment: ["Investment (one-off)", "Investissement (ponctuel)"], running: ["Running cost", "Frais de fonctionnement"]},
  currency: {XAF: ["FCFA", "FCFA"], EUR: ["EUR", "EUR"], GBP: ["GBP", "GBP"], USD: ["USD", "USD"]},
  source_type: {own_funds: ["Own funds", "Fonds propres"], partner: ["Partner investment", "Apport d’un partenaire"], donation: ["Donation", "Don"], grant: ["Grant", "Subvention"],
                loan: ["Loan", "Prêt"], sales_reinvested: ["Sales reinvested", "Ventes réinvesties"], other: ["Other", "Autre"]},
  fstatus: {received: ["Received", "Reçu"], promised: ["Promised", "Promis"]},
  ownership: {foundation: ["Foundation land", "Terrain de la fondation"], neighbouring: ["Neighbouring land", "Terrain voisin"]},
  title_status: {in_progress: ["In progress", "En cours"], registered: ["Registered title", "Titre foncier obtenu"], pending_documents: ["Documents pending", "Documents en attente"], disputed: ["Disputed", "Litige"]},
  sale_activity: {fish: ["Fish", "Poisson"], aquaponics: ["Vegetables & herbs", "Légumes & herbes"], agroforestry: ["Fruit & cacao", "Fruits & cacao"], honey: ["Honey", "Miel"], tourism: ["Tourism & wellness", "Tourisme & bien-être"], other: ["Other", "Autre"]},
  payment_status: {paid: ["Paid", "Payé"], pending: ["Pending", "En attente"], partial: ["Partly paid", "Partiel"]},
  batch_status: {active: ["Active", "En cours"], harvested: ["Harvested", "Récolté"], closed: ["Closed", "Clôturé"]},
  system: {raft: ["Floating raft", "Radeaux flottants"], media: ["Media bed", "Bac à substrat"], soil: ["Soil", "Pleine terre"], other: ["Other", "Autre"]},
  species: {cacao: ["Cacao", "Cacaoyer"], avocado: ["Avocado", "Avocatier"], mango: ["Mango", "Manguier"], orange: ["Orange", "Oranger"], other: ["Other", "Autre"]},
  hive_status: {empty: ["Empty", "Vide"], occupied: ["Occupied", "Occupée"], strong: ["Strong colony", "Colonie forte"], weak: ["Weak colony", "Colonie faible"], absconded: ["Absconded", "Désertée"]},
  task_status: {todo: ["To do", "À faire"], doing: ["In progress", "En cours"], done: ["Done", "Fait"]},
  eq_kind: {check: ["Check", "Contrôle"], maintenance: ["Maintenance", "Entretien"], breakdown: ["Breakdown", "Panne"], repair: ["Repair", "Réparation"]},
  task_activity: {fish: ["Fish farm", "Pisciculture"], aquaponics: ["Aquaponics", "Aquaponie"], agroforestry: ["Agroforestry", "Agroforesterie"], honey: ["Apiculture", "Apiculture"],
                  infrastructure: ["Construction", "Construction"], land: ["Land", "Terrain"], tourism: ["Tourism", "Tourisme"], general: ["General", "Général"]},
};

// field labels
const F = {
  date: ["Date", "Date"], area: ["Area", "Domaine"], category: ["Category", "Catégorie"], kind: ["Type", "Type"], supplier: ["Supplier", "Fournisseur"],
  amount: ["Amount (FCFA)", "Montant (FCFA)"], original_amount: ["Original amount", "Montant d’origine"], currency: ["Currency", "Devise"],
  description: ["Description", "Description"], paid: ["Paid", "Payé"], receipt_ref: ["Receipt / invoice no.", "N° de reçu / facture"], notes: ["Notes", "Notes"],
  source_type: ["Source", "Source"], funder: ["From", "De la part de"], status: ["Status", "Statut"], year: ["Year", "Année"],
  name: ["Name", "Nom"], purchased_on: ["Purchase date", "Date d’achat"], area_ha: ["Area (ha)", "Surface (ha)"], price: ["Price (FCFA)", "Prix (FCFA)"],
  fees: ["Fees: notary, survey… (FCFA)", "Frais : notaire, géomètre… (FCFA)"], seller: ["Seller", "Vendeur"], title_status: ["Title", "Titre foncier"], location: ["Location", "Emplacement"],
  code: ["Code", "Code"], tank_id: ["Tank", "Bassin"], stocked_on: ["Stocked on", "Mis en charge le"], quantity: ["Quantity", "Quantité"], avg_weight_g: ["Avg. weight (g)", "Poids moyen (g)"],
  source: ["Source / supplier", "Provenance"], batch_id: ["Batch", "Lot"], deaths: ["Deaths", "Morts"], feed_kg: ["Feed (kg)", "Aliment (kg)"], temp_c: ["Water temp. (°C)", "Temp. eau (°C)"],
  ph: ["pH", "pH"], oxygen_mgl: ["Oxygen (mg/L)", "Oxygène (mg/L)"], water_level_cm: ["Water level (cm)", "Niveau d’eau (cm)"], from_tank: ["From tank", "Du bassin"], to_tank: ["To tank", "Vers le bassin"],
  ownership: ["Ownership", "Propriété"], sample_size: ["Fish weighed", "Poissons pesés"], fish_count: ["Number of fish", "Nombre de poissons"], kg: ["Weight (kg)", "Poids (kg)"],
  system: ["System", "Système"], area_m2: ["Area (m²)", "Surface (m²)"], bed_id: ["Bed", "Bac"], crop: ["Crop", "Culture"],
  ammonia_mgl: ["Ammonia (mg/L)", "Ammoniac (mg/L)"], nitrite_mgl: ["Nitrite (mg/L)", "Nitrite (mg/L)"], nitrate_mgl: ["Nitrate (mg/L)", "Nitrate (mg/L)"],
  species: ["Species", "Espèce"], surviving: ["Surviving", "Vivants"], hive_id: ["Hive", "Ruche"], installed_on: ["Installed on", "Installée le"], brood_ok: ["Brood healthy", "Couvain sain"],
  moisture_pct: ["Moisture (%)", "Humidité (%)"], batch_code: ["Batch code", "N° de lot"], activity: ["Activity", "Activité"], product: ["Product", "Produit"], buyer: ["Buyer", "Acheteur"],
  unit: ["Unit", "Unité"], unit_price: ["Unit price (FCFA)", "Prix unitaire (FCFA)"], total: ["Total (FCFA)", "Total (FCFA)"], payment_status: ["Payment", "Paiement"], invoice_ref: ["Invoice no.", "N° de facture"],
  min_level: ["Minimum stock", "Stock minimum"], item_id: ["Item", "Article"], quantity_move: ["Quantity (+ in / − out)", "Quantité (+ entrée / − sortie)"], reason: ["Reason", "Motif"],
  title: ["Task", "Tâche"], due_on: ["Due", "Échéance"], assigned_to: ["Assigned to", "Responsable"], equipment: ["Equipment", "Équipement"], cost: ["Cost (FCFA)", "Coût (FCFA)"],
};

// table definitions: [field, type, extra]
const DEF = {
  funding: {order: "date", fields: [["date", "date", {req: 1}], ["source_type", "sel", {o: "source_type", req: 1}], ["funder", "text"], ["amount", "money", {req: 1}],
    ["original_amount", "num"], ["currency", "sel", {o: "currency"}], ["area", "sel", {o: "area"}], ["status", "sel", {o: "fstatus", req: 1, def: "received"}], ["notes", "area"]]},
  expenses: {order: "date", fields: [["date", "date", {req: 1}], ["area", "sel", {o: "area", req: 1}], ["category", "sel", {o: "category", req: 1}], ["kind", "sel", {o: "kind", req: 1, def: "running"}],
    ["description", "text"], ["supplier", "text"], ["amount", "money", {req: 1}], ["original_amount", "num", {hide: 1}], ["currency", "sel", {o: "currency", hide: 1}],
    ["paid", "bool", {def: true}], ["receipt_ref", "text", {hide: 1}]]},
  budgets: {order: "year", fields: [["year", "int", {req: 1}], ["area", "sel", {o: "area", req: 1}], ["amount", "money", {req: 1}], ["notes", "text"]]},
  land_plots: {order: "name", asc: 1, fields: [["name", "text", {req: 1}], ["ownership", "sel", {o: "ownership", req: 1, def: "foundation"}], ["purchased_on", "date"], ["area_ha", "num"], ["price", "money"], ["fees", "money"], ["seller", "text"],
    ["title_status", "sel", {o: "title_status", def: "in_progress"}], ["location", "text"], ["notes", "area"]]},
  batches: {order: "stocked_on", fields: [["code", "text", {req: 1}], ["tank_id", "tank", {req: 1}], ["stocked_on", "date", {req: 1}], ["quantity", "int", {req: 1}],
    ["avg_weight_g", "num"], ["source", "text"], ["status", "sel", {o: "batch_status", def: "active"}], ["notes", "area"]]},
  fish_logs: {order: "date", fields: [["date", "date", {req: 1}], ["tank_id", "tank", {req: 1}], ["batch_id", "ref", {t: "batches", lbl: "code", hide: 1}], ["deaths", "int"], ["feed_kg", "num"],
    ["temp_c", "num"], ["ph", "num"], ["oxygen_mgl", "num"], ["water_level_cm", "num"], ["notes", "area"]]},
  weight_samples: {order: "date", fields: [["date", "date", {req: 1}], ["batch_id", "ref", {t: "batches", lbl: "code", req: 1}], ["sample_size", "int"], ["avg_weight_g", "num", {req: 1}], ["notes", "text"]]},
  transfers: {order: "date", fields: [["date", "date", {req: 1}], ["batch_id", "ref", {t: "batches", lbl: "code", req: 1}], ["from_tank", "tank"], ["to_tank", "tank"], ["quantity", "int"], ["notes", "text"]]},
  fish_harvests: {order: "date", fields: [["date", "date", {req: 1}], ["batch_id", "ref", {t: "batches", lbl: "code"}], ["tank_id", "tank"], ["fish_count", "int"], ["kg", "num", {req: 1}], ["notes", "text"]]},
  beds: {order: "name", fields: [["name", "text", {req: 1}], ["system", "sel", {o: "system"}], ["area_m2", "num"], ["notes", "text"]]},
  plantings: {order: "date", fields: [["date", "date", {req: 1}], ["bed_id", "ref", {t: "beds", lbl: "name"}], ["crop", "text", {req: 1}], ["quantity", "int"], ["notes", "text"]]},
  crop_harvests: {order: "date", fields: [["date", "date", {req: 1}], ["bed_id", "ref", {t: "beds", lbl: "name"}], ["crop", "text", {req: 1}], ["kg", "num", {req: 1}], ["notes", "text"]]},
  water_tests: {order: "date", fields: [["date", "date", {req: 1}], ["location", "text"], ["ph", "num"], ["ammonia_mgl", "num"], ["nitrite_mgl", "num"], ["nitrate_mgl", "num"], ["temp_c", "num"], ["notes", "text"]]},
  tree_plantings: {order: "date", fields: [["date", "date", {req: 1}], ["species", "sel", {o: "species", req: 1}], ["quantity", "int", {req: 1}], ["surviving", "int"], ["location", "text"], ["notes", "text"]]},
  tree_yields: {order: "date", fields: [["date", "date", {req: 1}], ["species", "sel", {o: "species", req: 1}], ["kg", "num", {req: 1}], ["notes", "text"]]},
  hives: {order: "code", asc: 1, fields: [["code", "text", {req: 1}], ["location", "text"], ["installed_on", "date"], ["status", "sel", {o: "hive_status", def: "empty"}], ["notes", "text"]]},
  hive_inspections: {order: "date", fields: [["date", "date", {req: 1}], ["hive_id", "ref", {t: "hives", lbl: "code", req: 1}], ["status", "sel", {o: "hive_status"}], ["brood_ok", "bool"], ["notes", "text"]]},
  honey_harvests: {order: "date", fields: [["date", "date", {req: 1}], ["hive_id", "ref", {t: "hives", lbl: "code"}], ["kg", "num", {req: 1}], ["moisture_pct", "num"], ["batch_code", "text"], ["notes", "text"]]},
  sales: {order: "date", fields: [["date", "date", {req: 1}], ["activity", "sel", {o: "sale_activity", req: 1}], ["product", "text"], ["buyer", "text"], ["quantity", "num"], ["unit", "text"],
    ["unit_price", "money"], ["total", "money", {req: 1}], ["payment_status", "sel", {o: "payment_status", def: "paid"}], ["invoice_ref", "text", {hide: 1}], ["notes", "text", {hide: 1}]]},
  inventory_items: {order: "name", asc: 1, fields: [["name", "text", {req: 1}], ["unit", "text"], ["min_level", "num"], ["activity", "sel", {o: "task_activity"}], ["notes", "text", {hide: 1}]]},
  inventory_moves: {order: "date", fields: [["date", "date", {req: 1}], ["item_id", "ref", {t: "inventory_items", lbl: "name", req: 1}], ["quantity", "num", {req: 1, label: "quantity_move"}], ["reason", "text"]]},
  tasks: {order: "due_on", asc: 1, fields: [["title", "text", {req: 1}], ["activity", "sel", {o: "task_activity"}], ["due_on", "date"], ["assigned_to", "text"], ["status", "sel", {o: "task_status", def: "todo"}], ["notes", "area"]]},
  equipment_logs: {order: "date", fields: [["date", "date", {req: 1}], ["equipment", "text", {req: 1}], ["kind", "sel", {o: "eq_kind", req: 1}], ["cost", "money"], ["notes", "area"]]},
};
const AUTO_TOTAL = {sales: r => (r.quantity && r.unit_price) ? r.quantity * r.unit_price : null};

// ------------------------------------------------------------------ state
const S = {lang: "en", db: null, user: null, role: null, data: {}, settings: {forecast: {}, alerts: {}}, tab: "overview", period: "all", charts: [], sub: {}};
try { S.lang = localStorage.getItem("ep_lang") || (navigator.language || "").startsWith("fr") && "fr" || "en"; } catch (e) {}
const t = k => (L[S.lang][k] ?? L.en[k] ?? k);
const fl = k => (F[k] ? F[k][S.lang === "fr" ? 1 : 0] : t(k));
const ol = (o, v) => (OPT[o] && OPT[o][v]) ? OPT[o][v][S.lang === "fr" ? 1 : 0] : (v ?? "");
const fmt = (n, d = 0) => (n == null || n === "" || isNaN(n)) ? "–" : Number(n).toLocaleString(S.lang === "fr" ? "fr-FR" : "en-GB", {maximumFractionDigits: d, minimumFractionDigits: 0});
const money = n => fmt(Math.round(n || 0));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const fdate = d => d ? new Date(d + "T00:00:00").toLocaleDateString(S.lang === "fr" ? "fr-FR" : "en-GB", {day: "numeric", month: "short", year: "numeric"}) : "–";
const today = () => { const x = new Date(); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const pd = d => d.split("-").map(Number);
const addMonths = (d, m) => { const [y, mo, da] = pd(d); const last = new Date(Date.UTC(y, mo - 1 + m + 1, 0)).getUTCDate(); return new Date(Date.UTC(y, mo - 1 + m, Math.min(da, last))).toISOString().slice(0, 10); };
const addDays = (d, n) => { const [y, mo, da] = pd(d); return new Date(Date.UTC(y, mo - 1, da + n)).toISOString().slice(0, 10); };
const daysBetween = (a, b) => { const u = d => { const [y, m, x] = pd(d); return Date.UTC(y, m - 1, x); }; return Math.round((u(b) - u(a)) / 864e5); };
const ym = d => (d || "").slice(0, 7);
const sum = (arr, f) => arr.reduce((s, r) => s + (Number(typeof f === "function" ? f(r) : r[f]) || 0), 0);
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const $ = (s, el = document) => el.querySelector(s);
const canWrite = () => ["admin", "manager", "staff", "finance"].includes(S.role);
const inPeriod = d => S.period === "all" || (S.period.length === 4 ? (d || "").startsWith(S.period) : ym(d) === S.period);
const rows = (tbl, dated = true) => (S.data[tbl] || []).filter(r => !dated || !DEF[tbl] || DEF[tbl].fields[0][1] !== "date" || inPeriod(r.date));

function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove("on"), 2200); }

function applyStatic() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === S.lang));
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-lang]"); if (!b) return;
  S.lang = b.dataset.lang; try { localStorage.setItem("ep_lang", S.lang); } catch (x) {}
  applyStatic(); if (S.user && S.role) { buildPeriod(); buildTabs(); render(); }
});

// ------------------------------------------------------------------ auth + data
async function init() {
  applyStatic();
  const cfg = window.ECOPARK_SUPABASE || {};
  if (!cfg.url || !cfg.anonKey || !window.supabase) { $("#login").hidden = false; $("#loginMsg").textContent = t("not_configured"); return; }
  S.db = window.supabase.createClient(cfg.url, cfg.anonKey);
  $("#loginForm").addEventListener("submit", async e => {
    e.preventDefault(); const f = new FormData(e.target); $("#loginMsg").textContent = "";
    const {error} = await S.db.auth.signInWithPassword({email: f.get("email"), password: f.get("password")});
    if (error) $("#loginMsg").textContent = t("bad_login"); else start();
  });
  $("#signOut").addEventListener("click", async () => { await S.db.auth.signOut(); location.reload(); });
  const {data} = await S.db.auth.getSession();
  if (data.session) start(); else $("#login").hidden = false;
}

async function start() {
  const {data: u} = await S.db.auth.getUser(); S.user = u.user;
  const {data: m} = await S.db.from("farm_members").select("role,name").eq("user_id", S.user.id).maybeSingle();
  if (!m) { $("#login").hidden = false; $("#app").hidden = true; $("#loginMsg").textContent = t("not_member"); await S.db.auth.signOut(); return; }
  S.role = m.role; $("#login").hidden = true; $("#app").hidden = false;
  $("#view").innerHTML = `<p class="empty">${t("loading")}</p>`;
  await loadAll(); buildPeriod(); buildTabs(); render();
}

const TABLES = Object.keys(DEF).concat(["tanks"]);
async function loadAll() {
  const res = await Promise.all(TABLES.map(tb => S.db.from(tb).select("*").limit(5000)));
  TABLES.forEach((tb, i) => S.data[tb] = res[i].data || []);
  const st = await S.db.from("settings").select("*");
  (st.data || []).forEach(r => S.settings[r.key] = r.value || {});
  S.data.tanks.sort((a, b) => a.sort - b.sort);
}
async function reload(tb) {
  const r = await S.db.from(tb).select("*").limit(5000); S.data[tb] = r.data || [];
}

// ------------------------------------------------------------------ period + tabs
function buildPeriod() {
  const dates = []; Object.keys(DEF).forEach(k => (S.data[k] || []).forEach(r => r.date && dates.push(r.date)));
  const months = new Set([ym(today())]); dates.forEach(d => months.add(ym(d)));
  const years = new Set([...months].map(m => m.slice(0, 4)));
  const sel = $("#period"); const mm = [...months].sort().reverse(); const yy = [...years].sort().reverse();
  sel.innerHTML = `<option value="all">${t("all_time")}</option>` + yy.map(y => `<option value="${y}">${y}</option>`).join("") +
    mm.map(m => `<option value="${m}">${new Date(m + "-01T00:00:00").toLocaleDateString(S.lang === "fr" ? "fr-FR" : "en-GB", {month: "long", year: "numeric"})}</option>`).join("");
  sel.value = S.period; sel.onchange = () => { S.period = sel.value; render(); };
}
const TABS = ["overview", "finance", "land", "fish", "aquaponics", "agro", "honey", "sales", "inventory", "tasks", "reports", "settings"];
function buildTabs() {
  $("#tabs").innerHTML = TABS.map(k => `<button data-tab="${k}" class="${S.tab === k ? "on" : ""}">${t("tab_" + k)}</button>`).join("");
  $("#tabs").onclick = e => { const b = e.target.closest("[data-tab]"); if (!b) return; S.tab = b.dataset.tab; buildTabs(); render(); window.scrollTo(0, 0); };
}

// ------------------------------------------------------------------ generic table card
function labelOf(tb, f, v, r) {
  const [k, type, x = {}] = f;
  if (v == null || v === "") return "–";
  if (type === "sel") return esc(ol(x.o, v));
  if (type === "bool") return v ? t("yes") : t("no");
  if (type === "date") return fdate(v);
  if (type === "money") return money(v);
  if (type === "num" || type === "int") return fmt(v, 2);
  if (type === "ref") { const o = (S.data[x.t] || []).find(z => z.id === v); return esc(o ? o[x.lbl] : "–"); }
  return esc(v);
}
function tableCard(tb, {title, filter, extra = "", hideCols = [], footer = true, limit = 300} = {}) {
  const def = DEF[tb]; const cols = def.fields.filter(f => !(f[2] || {}).hide && !hideCols.includes(f[0]));
  let list = (S.data[tb] || []).filter(r => def.fields[0][1] !== "date" || inPeriod(r.date)).filter(filter || (() => true));
  const ok = def.order; list.sort((a, b) => String(a[ok] ?? "").localeCompare(String(b[ok] ?? ""), undefined, {numeric: true}) * (def.asc ? 1 : -1));
  const moneyCols = cols.filter(f => f[1] === "money" || f[0] === "kg");
  const head = cols.map(f => `<th class="${["money", "num", "int"].includes(f[1]) ? "num" : ""}">${esc(fl((f[2] || {}).label || f[0]))}</th>`).join("");
  const body = list.slice(0, limit).map(r => `<tr>${cols.map(f => `<td class="${["money", "num", "int"].includes(f[1]) ? "num" : ""}">${labelOf(tb, f, r[f[0]], r)}</td>`).join("")}` +
    `<td class="num">${canWrite() ? `<button class="icon-btn" data-edit="${tb}:${r.id}" title="${t("edit")}">✎</button><button class="icon-btn" data-del="${tb}:${r.id}" title="${t("delete")}">✕</button>` : ""}</td></tr>`).join("");
  const foot = footer && moneyCols.length && list.length ? `<tfoot><tr>${cols.map((f, i) => `<td class="${moneyCols.includes(f) ? "num" : ""}">${i === 0 ? t("total") : moneyCols.includes(f) ? (f[0] === "kg" ? fmt(sum(list, f[0]), 1) : money(sum(list, f[0]))) : ""}</td>`).join("")}<td></td></tr></tfoot>` : "";
  return `<section class="card"><div class="card-head"><h2>${esc(title || t(tb))}</h2><div>${extra}${canWrite() ? `<button class="btn btn-deep sm" data-add="${tb}">+ ${t("add")}</button>` : ""}</div></div>
    <div class="tbl-wrap"><table><thead><tr>${head}<th></th></tr></thead><tbody>${body || `<tr><td class="empty" colspan="${cols.length + 1}">${t("no_records")}</td></tr>`}</tbody>${foot}</table></div></section>`;
}

// ------------------------------------------------------------------ form modal
function openForm(tb, id, preset = {}) {
  const def = DEF[tb]; const r = id ? (S.data[tb] || []).find(x => x.id === id) : null;
  const val = (k, x) => r ? r[k] : (preset[k] ?? (x.def ?? (k === "date" ? today() : k === "year" ? new Date().getFullYear() : "")));
  const input = ([k, type, x = {}]) => {
    const v = val(k, x); const req = x.req ? "required" : ""; const lab = esc(fl(x.label || k)) + (x.req ? " *" : "");
    if (type === "sel") return `<label><span>${lab}</span><select name="${k}" ${req}><option value=""></option>${Object.keys(OPT[x.o]).map(o => `<option value="${o}" ${o === v ? "selected" : ""}>${esc(ol(x.o, o))}</option>`).join("")}</select></label>`;
    if (type === "tank") return `<label><span>${lab}</span><select name="${k}" ${req}><option value=""></option>${S.data.tanks.map(o => `<option value="${o.id}" ${o.id === v ? "selected" : ""}>${o.id} · ${t(o.kind)}</option>`).join("")}</select></label>`;
    if (type === "ref") return `<label><span>${lab}</span><select name="${k}" ${req}><option value=""></option>${(S.data[x.t] || []).slice().sort((a, b) => String(a[x.lbl]).localeCompare(String(b[x.lbl]), undefined, {numeric: true})).map(o => `<option value="${o.id}" ${o.id === v ? "selected" : ""}>${esc(o[x.lbl])}</option>`).join("")}</select></label>`;
    if (type === "bool") return `<label><span>${lab}</span><select name="${k}"><option value="true" ${v === true || v === "" && x.def ? "selected" : ""}>${t("yes")}</option><option value="false" ${v === false ? "selected" : ""}>${t("no")}</option></select></label>`;
    if (type === "area") return `<label class="wide"><span>${lab}</span><textarea name="${k}">${esc(v)}</textarea></label>`;
    const it = type === "date" ? "date" : ["num", "int", "money"].includes(type) ? "number" : "text";
    const step = type === "int" || type === "money" ? "1" : "any";
    return `<label class="${k === "description" || k === "title" ? "wide" : ""}"><span>${lab}</span><input name="${k}" type="${it}" ${it === "number" ? `step="${step}"` : ""} value="${esc(v)}" ${req}></label>`;
  };
  const f = $("#modalForm");
  f.innerHTML = `<h2>${t(id ? "edit" : "add")} · ${esc(t(tb))}</h2><div class="fields">${def.fields.map(input).join("")}</div>
    <div class="modal-actions"><button class="btn btn-line" value="cancel" formnovalidate>${t("cancel")}</button><button class="btn btn-gold" value="save">${t("save")}</button></div>`;
  if (AUTO_TOTAL[tb]) f.addEventListener("input", () => {
    const q = Number(f.quantity?.value), p = Number(f.unit_price?.value);
    if (q && p && f.total && (!f.total.dataset.touched)) f.total.value = Math.round(q * p);
  });
  if (f.total) f.total.addEventListener("input", () => f.total.dataset.touched = 1, {once: true});
  const dlg = $("#modal"); dlg.showModal();
  dlg.onclose = async () => {
    if (dlg.returnValue !== "save") return;
    const out = {};
    def.fields.forEach(([k, type]) => {
      const el = f.elements[k]; if (!el) return; let v = el.value;
      if (v === "") v = null; else if (["num", "int", "money"].includes(type)) v = Number(v); else if (type === "bool") v = v === "true";
      out[k] = v;
    });
    const q = id ? S.db.from(tb).update(out).eq("id", id) : S.db.from(tb).insert(out);
    const {error} = await q;
    if (error) { toast(t("error") + ": " + error.message); return; }
    await reload(tb); toast(t("saved")); buildPeriod(); render();
  };
}
document.addEventListener("click", async e => {
  const a = e.target.closest("[data-add]"), ed = e.target.closest("[data-edit]"), dl = e.target.closest("[data-del]");
  if (a) openForm(a.dataset.add, null, a.dataset.preset ? JSON.parse(a.dataset.preset) : {});
  if (ed) { const [tb, id] = ed.dataset.edit.split(":"); openForm(tb, id); }
  if (dl) {
    const [tb, id] = dl.dataset.del.split(":"); if (!confirm(t("confirm_delete"))) return;
    const {error} = await S.db.from(tb).delete().eq("id", id);
    if (error) { toast(t("error") + ": " + error.message); return; }
    await reload(tb); toast(t("deleted")); render();
  }
  const st = e.target.closest("[data-sub]"); if (st) { const [g, v] = st.dataset.sub.split(":"); S.sub[g] = v; render(); }
});

// ------------------------------------------------------------------ calculations
const fc = () => Object.assign({stock_per_tank: 850, survival: .85, target_weight_kg: .8, cycle_months: 6, price_per_kg: 2500, annual_opex: 10900000}, S.settings.forecast || {});
const al = () => Object.assign({oxygen_min: 3, temp_min: 22, temp_max: 32, ph_min: 6.5, ph_max: 8.5, deaths_pct_week: 2, hive_inspection_days: 30, harvest_warning_days: 14}, S.settings.alerts || {});

function batchInfo(b) {
  const logs = S.data.fish_logs.filter(l => l.batch_id === b.id || (!l.batch_id && l.tank_id === b.tank_id && l.date >= b.stocked_on && b.status === "active"));
  const deaths = sum(logs, "deaths"), feed = sum(logs, "feed_kg");
  const harvested = S.data.fish_harvests.filter(h => h.batch_id === b.id);
  const est = Math.max(0, b.quantity - deaths - sum(harvested, "fish_count"));
  const samples = S.data.weight_samples.filter(w => w.batch_id === b.id).sort((x, y) => x.date < y.date ? 1 : -1);
  const kg = sum(harvested, "kg");
  return {deaths, feed, est, kg, fcr: kg ? feed / kg : null, weight: samples[0]?.avg_weight_g, due: addMonths(b.stocked_on, fc().cycle_months), age: daysBetween(b.stocked_on, today())};
}
function activeBatch(tankId) { return S.data.batches.filter(b => b.tank_id === tankId && b.status === "active").sort((a, b) => a.stocked_on < b.stocked_on ? 1 : -1)[0]; }
function lastLog(tankId) { return S.data.fish_logs.filter(l => l.tank_id === tankId).sort((a, b) => a.date < b.date ? 1 : -1)[0]; }

function finance() {
  const fund = rows("funding"), exp = rows("expenses"), sal = rows("sales");
  const received = sum(fund.filter(f => f.status === "received"), "amount"), promised = sum(fund.filter(f => f.status === "promised"), "amount");
  const spent = sum(exp, "amount"), invest = sum(exp.filter(e => e.kind === "investment"), "amount"), running = spent - invest;
  const revenue = sum(sal, "total");
  // land purchases recorded only in land_plots (not duplicated in expenses) are added to spending
  const landOnly = (S.data.land_plots || []).filter(p => (p.ownership || "foundation") === "foundation").filter(p => inPeriod(p.purchased_on) || S.period === "all");
  const landExp = exp.some(e => e.category === "land_purchase") ? 0 : sum(landOnly, p => (p.price || 0) + (p.fees || 0));
  return {received, promised, spent: spent + landExp, invest: invest + landExp, running, revenue, result: revenue - running, balance: received + revenue - spent - landExp, landExp};
}

function alertsList() {
  const A = [], a = al(), now = today();
  S.data.tanks.forEach(tk => {
    const l = lastLog(tk.id); if (l && daysBetween(l.date, now) <= 3) {
      if (l.oxygen_mgl != null && l.oxygen_mgl < a.oxygen_min) A.push(["bad", fill(t("a_oxygen"), {t: tk.id, v: l.oxygen_mgl})]);
      if (l.temp_c != null && (l.temp_c < a.temp_min || l.temp_c > a.temp_max)) A.push(["warn", fill(t("a_temp"), {t: tk.id, v: l.temp_c})]);
      if (l.ph != null && (l.ph < a.ph_min || l.ph > a.ph_max)) A.push(["warn", fill(t("a_ph"), {t: tk.id, v: l.ph})]);
    }
    const b = activeBatch(tk.id); if (!b) return;
    const wk = S.data.fish_logs.filter(x => x.tank_id === tk.id && daysBetween(x.date, now) <= 7 && x.date >= b.stocked_on);
    const d = sum(wk, "deaths"), p = b.quantity ? d / b.quantity * 100 : 0;
    if (p >= a.deaths_pct_week) A.push(["bad", fill(t("a_deaths"), {n: d, t: tk.id, p: fmt(p, 1)})]);
    if (tk.kind === "growout") {
      const due = addMonths(b.stocked_on, fc().cycle_months), dd = daysBetween(now, due);
      if (dd < 0) A.push(["warn", fill(t("a_harvest_late"), {b: b.code, t: tk.id, d: fdate(due)})]);
      else if (dd <= a.harvest_warning_days) A.push(["ok", fill(t("a_harvest"), {b: b.code, t: tk.id, d: fdate(due)})]);
    }
  });
  stockLevels().forEach(i => { if (i.min_level && i.stock < i.min_level && S.data.inventory_moves.some(m => m.item_id === i.id)) A.push(["warn", fill(t("a_stock"), {i: i.name, q: fmt(i.stock, 1), u: i.unit || ""})]); });
  S.data.tasks.filter(x => x.status !== "done" && x.due_on && x.due_on < now).forEach(x => A.push(["warn", fill(t("a_task"), {x: x.title, d: fdate(x.due_on)})]));
  const occ = S.data.hives.filter(h => !["empty", "absconded"].includes(h.status));
  const stale = occ.filter(h => { const last = S.data.hive_inspections.filter(i => i.hive_id === h.id).map(i => i.date).sort().pop(); return !last || daysBetween(last, now) > a.hive_inspection_days; });
  if (stale.length) A.push(["warn", fill(t("a_hive"), {n: stale.length, d: a.hive_inspection_days})]);
  S.data.funding.filter(f => f.status === "promised").forEach(f => A.push(["ok", fill(t("a_promised"), {a: money(f.amount), f: f.funder || ol("source_type", f.source_type)})]));
  const unpaid = S.data.sales.filter(s => s.payment_status !== "paid"); if (unpaid.length) A.push(["warn", fill(t("a_unpaid"), {n: unpaid.length, a: money(sum(unpaid, "total"))})]);
  if (!fc().start_date) A.push(["ok", t("a_start")]);
  return A;
}
function stockLevels() { return S.data.inventory_items.map(i => Object.assign({}, i, {stock: sum(S.data.inventory_moves.filter(m => m.item_id === i.id), "quantity")})); }
const alertsHtml = A => A.length ? `<div class="alerts">${A.map(([k, m]) => `<div class="alert ${k === "bad" ? "bad" : k === "ok" ? "ok" : ""}">${k === "bad" ? "⚠" : k === "ok" ? "ℹ" : "!"}<span>${esc(m)}</span></div>`).join("")}</div>` : `<p class="alert ok">✓ ${t("no_alerts")}</p>`;
const kpi = (label, value, sub = "", cls = "") => `<div class="kpi ${cls}"><span>${esc(label)}</span><b class="${value.startsWith && value.startsWith("-") ? "neg" : ""}">${value}</b>${sub ? `<small>${sub}</small>` : ""}</div>`;
const head = (title, sub, tools = "") => `<div class="page-head"><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${tools}</div>`;
const subTabs = (g, items) => { const cur = S.sub[g] || items[0]; return [`<div class="sub-tabs">${items.map(i => `<button data-sub="${g}:${i}" class="${i === cur ? "on" : ""}">${t(i)}</button>`).join("")}</div>`, cur]; };

// ------------------------------------------------------------------ charts
function chart(id, cfg) { const c = document.getElementById(id); if (!c || !window.Chart) return; S.charts.push(new Chart(c, cfg)); }
const PAL = ["#103B28", "#C5A059", "#386641", "#795548", "#C4A484", "#6f9a7c", "#a8743e", "#2c5d4a", "#d8c08a", "#8a6a55", "#4e7d5e"];

// ------------------------------------------------------------------ views
const V = {};
V.overview = () => {
  const f = finance(), A = alertsList();
  const fishIn = sum(S.data.batches.filter(b => b.status === "active"), b => batchInfo(b).est);
  const next = S.data.batches.filter(b => b.status === "active" && S.data.tanks.find(x => x.id === b.tank_id)?.kind === "growout").map(b => ({b, due: addMonths(b.stocked_on, fc().cycle_months)})).sort((a, b) => a.due < b.due ? -1 : 1)[0];
  const occ = S.data.hives.filter(h => !["empty", "absconded"].includes(h.status)).length;
  const trees = sum(S.data.tree_plantings, "quantity");
  const exp = rows("expenses");
  const byArea = {}; exp.forEach(e => byArea[e.area] = (byArea[e.area] || 0) + Number(e.amount || 0)); if (f.landExp) byArea.land = (byArea.land || 0) + f.landExp;
  const areas = Object.keys(byArea).sort((a, b) => byArea[b] - byArea[a]);
  return head(t("ov_title"), t("ov_sub")) +
    `<div class="kpis">${kpi(t("k_funding"), money(f.received), "FCFA", "dark")}${kpi(t("k_spent"), money(f.spent), `${t("k_invest")}: ${money(f.invest)} · ${t("k_running")}: ${money(f.running)}`)}
      ${kpi(t("k_balance"), money(f.balance), "FCFA")}${kpi(t("k_revenue"), money(f.revenue), "FCFA")}${kpi(t("k_result"), money(f.result), t("k_revenue") + " − " + t("k_running").toLowerCase())}
      ${f.promised ? kpi(t("k_promised"), money(f.promised), "FCFA") : ""}</div>
    <div class="kpis">${kpi(t("k_fish_in"), fmt(fishIn))}${kpi(t("k_next_harvest"), next ? fdate(next.due) : "–", next ? `${next.b.tank_id} · ${esc(next.b.code)}` : "")}
      ${kpi(t("k_harvest_kg"), fmt(sum(rows("fish_harvests"), "kg"), 1) + " kg")}${kpi(t("k_hives"), `${occ} / ${S.data.hives.length}`)}${kpi(t("k_trees"), fmt(trees))}</div>
    <div class="grid g2"><section class="card"><div class="card-head"><h2>${t("alerts")}</h2></div>${alertsHtml(A)}</section>
      <section class="card"><div class="card-head"><h2>${t("spend_by_area")}</h2></div>${areas.length ? `<div class="chart-box"><canvas id="cArea"></canvas></div>` : `<p class="empty">${t("no_records")}</p>`}</section></div>
    <section class="card"><div class="card-head"><h2>${t("monthly")}</h2></div><div class="chart-box"><canvas id="cMonth"></canvas></div></section>
    ${budgetCard()}`;
};
V.overview.after = () => {
  const f = finance(), exp = rows("expenses");
  const byArea = {}; exp.forEach(e => byArea[e.area] = (byArea[e.area] || 0) + Number(e.amount || 0)); if (f.landExp) byArea.land = (byArea.land || 0) + f.landExp;
  const areas = Object.keys(byArea).sort((a, b) => byArea[b] - byArea[a]);
  chart("cArea", {type: "doughnut", data: {labels: areas.map(a => ol("area", a)), datasets: [{data: areas.map(a => byArea[a]), backgroundColor: PAL, borderWidth: 0}]},
    options: {maintainAspectRatio: false, plugins: {legend: {position: "right"}, tooltip: {callbacks: {label: c => `${c.label}: ${money(c.raw)} FCFA`}}}}});
  const months = monthAxis();
  const by = (tb, f, filt = () => true) => months.map(m => sum((S.data[tb] || []).filter(r => ym(r.date) === m && filt(r)), f));
  chart("cMonth", {type: "bar", data: {labels: months.map(mLabel), datasets: [
    {label: t("funding_in"), data: by("funding", "amount", r => r.status === "received"), backgroundColor: "#C4A484"},
    {label: t("spending"), data: by("expenses", "amount"), backgroundColor: "#795548"},
    {label: t("income"), data: by("sales", "total"), backgroundColor: "#386641"}]},
    options: {maintainAspectRatio: false, scales: {y: {ticks: {callback: v => money(v)}}}, plugins: {tooltip: {callbacks: {label: c => `${c.dataset.label}: ${money(c.raw)} FCFA`}}}}});
};
function monthAxis() {
  if (/^\d{4}$/.test(S.period)) return Array.from({length: 12}, (_, i) => `${S.period}-${String(i + 1).padStart(2, "0")}`);
  const end = S.period.length === 7 ? S.period : ym(today()); const out = [];
  for (let i = 11; i >= 0; i--) out.push(ym(addMonths(end + "-01", -i))); return out;
}
const mLabel = m => new Date(m + "-01T00:00:00").toLocaleDateString(S.lang === "fr" ? "fr-FR" : "en-GB", {month: "short", year: "2-digit"});
function budgetCard() {
  const yr = /^\d{4}/.test(S.period) ? S.period.slice(0, 4) : String(new Date().getFullYear());
  const b = S.data.budgets.filter(x => String(x.year) === yr); if (!b.length) return "";
  const exp = S.data.expenses.filter(e => (e.date || "").startsWith(yr));
  const rowsH = b.map(x => { const act = sum(exp.filter(e => e.area === x.area), "amount"); const p = x.amount ? act / x.amount * 100 : 0;
    return `<tr><td>${esc(ol("area", x.area))}</td><td class="num">${money(x.amount)}</td><td class="num">${money(act)}</td><td class="num ${x.amount - act < 0 ? "neg" : ""}">${money(x.amount - act)}</td><td style="min-width:140px"><div class="bar"><i class="${p > 100 ? "over" : ""}" style="width:${Math.min(p, 100)}%"></i></div><small>${fmt(p)}%</small></td></tr>`; }).join("");
  return `<section class="card"><div class="card-head"><h2>${t("budget_vs_actual")} · ${yr}</h2></div><div class="tbl-wrap"><table><thead><tr><th></th><th class="num">${t("budget")}</th><th class="num">${t("actual")}</th><th class="num">${t("left")}</th><th>${t("used")}</th></tr></thead><tbody>${rowsH}</tbody></table></div></section>`;
}

V.finance = () => {
  const f = finance(); const [tabs, cur] = subTabs("fin", ["funding", "expenses", "budgets"]);
  return head(t("fin_title"), t("fin_sub")) +
    `<div class="kpis">${kpi(t("k_funding"), money(f.received), "FCFA", "dark")}${kpi(t("k_spent"), money(f.spent), "FCFA")}${kpi(t("k_invest"), money(f.invest))}${kpi(t("k_running"), money(f.running))}${kpi(t("k_balance"), money(f.balance), "FCFA")}</div>` +
    tabs + tableCard(cur) + (cur === "budgets" ? budgetCard() : "");
};
V.land = () => {
  const p = S.data.land_plots.filter(x => (x.ownership || "foundation") === "foundation"), nb = S.data.land_plots.filter(x => x.ownership === "neighbouring");
  return head(t("land_title"), t("land_sub")) +
    `<div class="kpis">${kpi(ol("ownership", "foundation"), fmt(sum(p, "area_ha"), 2) + " ha", fmt(p.length) + " " + t("land_plots").toLowerCase(), "dark")}${kpi(t("k_land_cost"), money(sum(p, x => (x.price || 0) + (x.fees || 0))), "FCFA")}${nb.length ? kpi(ol("ownership", "neighbouring"), fmt(sum(nb, "area_ha"), 2) + " ha", S.lang === "fr" ? "Hors totaux de la fondation" : "Not in the foundation's totals") : ""}</div>` +
    tableCard("land_plots") +
    `<p class="notice">${S.lang === "fr" ? "Le coût des parcelles est compté dans les dépenses du projet. Si vous enregistrez aussi l’achat dans « Dépenses » (catégorie Achat de terrain), il n’est compté qu’une fois." : "Plot costs are counted in project spending. If you also record the purchase under Spending (category Land purchase), it is only counted once."}</p>`;
};
V.fish = () => {
  const [tabs, cur] = subTabs("fish", ["batches", "fish_logs", "weight_samples", "transfers", "fish_harvests"]);
  const cards = S.data.tanks.map(tk => {
    const b = activeBatch(tk.id), l = lastLog(tk.id);
    if (!b) return `<div class="tank"><h3>${tk.id} <span class="pill">${t(tk.kind)}</span></h3><p class="empty" style="padding:10px 0 0">${t("empty_tank")}</p>${canWrite() ? `<button class="btn btn-line sm" data-add="batches" data-preset='${JSON.stringify({tank_id: tk.id})}'>+ ${fl("batch_id")}</button>` : ""}</div>`;
    const i = batchInfo(b), late = tk.kind === "growout" && i.due <= today();
    return `<div class="tank"><h3>${tk.id} <span class="pill ${late ? "warn" : "ok"}">${late ? t("ready") : t("growing")}</span></h3>
      <dl><dt>${fl("batch_id")}</dt><dd>${esc(b.code)}</dd><dt>${t("stocked")}</dt><dd>${fdate(b.stocked_on)}</dd><dt>${t("age")}</dt><dd>${i.age} ${t("days")}</dd>
      <dt>${t("est_fish")}</dt><dd>${fmt(i.est)}</dd>${i.weight ? `<dt>${fl("avg_weight_g")}</dt><dd>${fmt(i.weight)} g</dd>` : ""}${tk.kind === "growout" ? `<dt>${t("exp_harvest")}</dt><dd>${fdate(i.due)}</dd>` : ""}
      <dt>${t("feed_used")}</dt><dd>${fmt(i.feed, 1)} kg</dd>${l ? `<dt>${t("last_reading")}</dt><dd>${fdate(l.date)}</dd><dt>O₂ · pH · °C</dt><dd>${fmt(l.oxygen_mgl, 1)} · ${fmt(l.ph, 1)} · ${fmt(l.temp_c, 1)}</dd>` : ""}</dl>
      ${canWrite() ? `<button class="btn btn-line sm" style="margin-top:8px" data-add="fish_logs" data-preset='${JSON.stringify({tank_id: tk.id, batch_id: b.id})}'>+ ${t("fish_logs")}</button>` : ""}</div>`;
  }).join("");
  const h = rows("fish_harvests"), fishSales = rows("sales").filter(s => s.activity === "fish");
  return head(t("fish_title"), t("fish_sub")) +
    `<div class="kpis">${kpi(t("k_fish_in"), fmt(sum(S.data.batches.filter(b => b.status === "active"), b => batchInfo(b).est)))}${kpi(t("k_harvest_kg"), fmt(sum(h, "kg"), 1) + " kg")}
     ${kpi(t("k_revenue"), money(sum(fishSales, "total")), "FCFA")}${kpi(t("feed_used"), fmt(sum(rows("fish_logs"), "feed_kg"), 1) + " kg")}</div>
    <section class="card"><div class="card-head"><h2>${t("tanks_now")}</h2></div><div class="tanks">${cards}</div></section>
    <section class="card"><div class="card-head"><h2>${t("calendar")}</h2></div>${calendar()}</section>` + tabs + tableCard(cur);
};
function calendar() {
  const grow = S.data.tanks.filter(x => x.kind === "growout"), cyc = fc().cycle_months;
  const hasBatches = S.data.batches.some(b => grow.some(g => g.id === b.tank_id));
  const start = hasBatches ? ym(S.data.batches.map(b => b.stocked_on).sort()[0]) : ym(fc().start_date || today());
  const months = Array.from({length: 12}, (_, i) => ym(addMonths(start + "-01", i)));
  const cell = (tk, m) => {
    if (hasBatches) {
      const bs = S.data.batches.filter(b => b.tank_id === tk.id);
      for (const b of bs) { const s = ym(b.stocked_on), hv = ym(addMonths(b.stocked_on, cyc)); if (m === hv) return "h"; if (m >= s && m < hv) return "g"; }
      return "e";
    }
    const i = grow.indexOf(tk), mi = months.indexOf(m);
    if (mi < i) return "e"; return (mi - i) > 0 && (mi - i) % cyc === 0 ? "h" : "g";
  };
  return `${hasBatches ? "" : `<p class="notice">${t("cal_plan")}</p>`}<div class="tbl-wrap"><table class="cal"><thead><tr><th></th>${months.map(m => `<th>${mLabel(m)}</th>`).join("")}</tr></thead><tbody>
    ${grow.map(tk => `<tr><th>${tk.id}</th>${months.map(m => { const c = cell(tk, m); return `<td class="${c}">${c === "h" ? "H" : ""}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div>
    <div class="legend"><span><i style="background:#cfe3d3"></i>${t("cal_growing")}</span><span><i style="background:var(--gold)"></i>${t("cal_harvest")}</span><span><i style="background:#f0ede4"></i>${t("cal_empty")}</span></div>`;
}
V.aquaponics = () => {
  const [tabs, cur] = subTabs("aq", ["crop_harvests", "plantings", "beds", "water_tests"]);
  return head(t("aq_title"), t("aq_sub")) +
    `<div class="kpis">${kpi(t("beds"), fmt(S.data.beds.length), fmt(sum(S.data.beds, "area_m2"), 1) + " m²")}${kpi(t("crop_harvests"), fmt(sum(rows("crop_harvests"), "kg"), 1) + " kg")}${kpi(t("k_revenue"), money(sum(rows("sales").filter(s => s.activity === "aquaponics"), "total")), "FCFA")}</div>` + tabs + tableCard(cur);
};
V.agro = () => {
  const [tabs, cur] = subTabs("agro", ["tree_plantings", "tree_yields"]);
  const sp = Object.keys(OPT.species).map(s => { const p = S.data.tree_plantings.filter(x => x.species === s); const q = sum(p, "quantity"), v = sum(p, x => x.surviving ?? x.quantity);
    return q ? `<tr><td>${ol("species", s)}</td><td class="num">${fmt(q)}</td><td class="num">${fmt(v)}</td><td class="num">${fmt(v / q * 100)}%</td><td class="num">${fmt(sum(S.data.tree_yields.filter(y => y.species === s), "kg"), 1)} kg</td></tr>` : ""; }).join("");
  return head(t("agro_title"), t("agro_sub")) +
    (sp ? `<section class="card"><div class="tbl-wrap"><table><thead><tr><th></th><th class="num">${t("planted")}</th><th class="num">${t("surviving")}</th><th class="num">${t("survival")}</th><th class="num">${t("tree_yields")}</th></tr></thead><tbody>${sp}</tbody></table></div></section>` : "") + tabs + tableCard(cur);
};
V.honey = () => {
  const [tabs, cur] = subTabs("honey", ["hives", "hive_inspections", "honey_harvests"]);
  const counts = Object.keys(OPT.hive_status).map(s => kpi(ol("hive_status", s), fmt(S.data.hives.filter(h => h.status === s).length))).join("");
  const hh = rows("honey_harvests"), wm = hh.filter(h => h.moisture_pct != null);
  return head(t("honey_title"), t("honey_sub")) +
    `<div class="kpis">${kpi(t("k_honey"), fmt(sum(hh, "kg"), 1) + " kg", `${t("avg_moisture")}: ${wm.length ? fmt(sum(wm, "moisture_pct") / wm.length, 1) + " %" : "–"}`, "dark")}${counts}</div>` + tabs + tableCard(cur, {limit: 500});
};
V.sales = () => {
  const s = rows("sales"); const by = Object.keys(OPT.sale_activity).map(a => [a, sum(s.filter(x => x.activity === a), "total")]).filter(x => x[1]);
  return head(t("sales_title"), t("sales_sub")) +
    `<div class="kpis">${kpi(t("k_revenue"), money(sum(s, "total")), "FCFA", "dark")}${by.map(([a, v]) => kpi(ol("sale_activity", a), money(v))).join("")}${kpi(t("k_pending"), money(sum(s.filter(x => x.payment_status !== "paid"), "total")))}</div>` + tableCard("sales");
};
V.inventory = () => {
  const st = stockLevels();
  return head(t("inv_title"), t("inv_sub")) +
    `<section class="card"><div class="card-head"><h2>${t("in_stock")}</h2></div><div class="tbl-wrap"><table><thead><tr><th>${fl("name")}</th><th class="num">${t("in_stock")}</th><th class="num">${fl("min_level")}</th><th></th></tr></thead><tbody>
    ${st.map(i => `<tr><td>${esc(i.name)}</td><td class="num">${fmt(i.stock, 1)} ${esc(i.unit || "")}</td><td class="num">${fmt(i.min_level, 1)}</td><td>${i.min_level && i.stock < i.min_level ? `<span class="pill bad">${t("low")}</span>` : `<span class="pill ok">${t("ok")}</span>`}</td></tr>`).join("") || `<tr><td class="empty" colspan="4">${t("no_records")}</td></tr>`}</tbody></table></div></section>` +
    tableCard("inventory_moves") + tableCard("inventory_items");
};
V.tasks = () => {
  const [tabs, cur] = subTabs("tk", ["tasks", "equipment_logs"]);
  const open = S.data.tasks.filter(x => x.status !== "done"), late = open.filter(x => x.due_on && x.due_on < today());
  return head(t("tasks_title"), t("tasks_sub")) + `<div class="kpis">${kpi(t("tasks"), fmt(open.length))}${kpi(t("overdue"), fmt(late.length), "", late.length ? "dark" : "")}</div>` + tabs +
    (cur === "tasks" ? tableCard("tasks", {filter: () => true}) : tableCard("equipment_logs"));
};
V.reports = () => {
  const f = finance(), exp = rows("expenses");
  const cats = Object.keys(OPT.category).map(c => [c, sum(exp.filter(e => e.category === c), "amount")]).filter(x => x[1]);
  const areas = Object.keys(OPT.area).map(c => [c, sum(exp.filter(e => e.area === c), "amount")]).filter(x => x[1]);
  const fund = Object.keys(OPT.source_type).map(c => [c, sum(rows("funding").filter(e => e.source_type === c && e.status === "received"), "amount")]).filter(x => x[1]);
  const fishKg = sum(rows("fish_harvests"), "kg"), feed = sum(rows("fish_logs"), "feed_kg");
  const tbl = (title, list, o) => `<section class="card"><div class="card-head"><h2>${title}</h2></div><table><tbody>${list.map(([k, v]) => `<tr><td>${esc(ol(o, k))}</td><td class="num">${money(v)}</td></tr>`).join("") || `<tr><td class="empty">${t("no_records")}</td></tr>`}</tbody>${list.length ? `<tfoot><tr><td>${t("total")}</td><td class="num">${money(sum(list, x => x[1]))}</td></tr></tfoot>` : ""}</table></section>`;
  const per = S.period === "all" ? t("all_time") : $("#period").selectedOptions[0]?.textContent;
  return head(t("rep_title"), t("rep_sub"), `<div class="no-print" style="display:flex;gap:8px"><button class="btn btn-line" id="printBtn">${t("print_pdf")}</button><button class="btn btn-deep" id="xlsBtn">${t("export_xlsx")}</button></div>`) +
    `<h2>${esc(per)}</h2><div class="kpis">${kpi(t("k_funding"), money(f.received))}${kpi(t("k_spent"), money(f.spent))}${kpi(t("k_revenue"), money(f.revenue))}${kpi(t("k_result"), money(f.result))}${kpi(t("k_balance"), money(f.balance))}</div>
    <div class="grid g3">${tbl(t("funding"), fund, "source_type")}${tbl(t("spend_by_area"), areas, "area")}${tbl(fl("category"), cats, "category")}</div>
    <section class="card"><div class="card-head"><h2>${t("rep_production")}</h2></div><table><tbody>
      <tr><td>${t("fish_harvests")}</td><td class="num">${fmt(fishKg, 1)} kg</td></tr><tr><td>${t("feed_used")}</td><td class="num">${fmt(feed, 1)} kg</td></tr>
      <tr><td>${t("fcr")}</td><td class="num">${fishKg ? fmt(feed / fishKg, 2) : "–"}</td></tr><tr><td>${fl("deaths")}</td><td class="num">${fmt(sum(rows("fish_logs"), "deaths"))}</td></tr>
      <tr><td>${t("crop_harvests")}</td><td class="num">${fmt(sum(rows("crop_harvests"), "kg"), 1)} kg</td></tr><tr><td>${t("tree_yields")}</td><td class="num">${fmt(sum(rows("tree_yields"), "kg"), 1)} kg</td></tr>
      <tr><td>${t("honey_harvests")}</td><td class="num">${fmt(sum(rows("honey_harvests"), "kg"), 1)} kg</td></tr></tbody></table></section>`;
};
V.reports.after = () => {
  $("#printBtn").onclick = () => window.print();
  $("#xlsBtn").onclick = () => {
    if (!window.XLSX) return;
    const wb = XLSX.utils.book_new();
    Object.keys(DEF).forEach(tb => {
      const def = DEF[tb]; const list = (S.data[tb] || []).filter(r => def.fields[0][1] !== "date" || inPeriod(r.date));
      const data = list.map(r => Object.fromEntries(def.fields.map(f => { const v = r[f[0]]; return [fl((f[2] || {}).label || f[0]), f[1] === "sel" ? ol(f[2].o, v) : f[1] === "ref" ? labelOf(tb, f, v).replace(/&amp;/g, "&") : f[1] === "bool" ? (v ? t("yes") : t("no")) : v]; })));
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data.length ? data : [{}]), t(tb).slice(0, 31));
    });
    XLSX.writeFile(wb, `EcoPark-Africa-${S.period === "all" ? "all" : S.period}-${today()}.xlsx`);
  };
};
V.settings = () => {
  const F1 = fc(), A1 = al(), admin = S.role === "admin";
  const inp = (k, v, type = "number") => `<label><span>${esc(t(k === "fcr" ? "fcr_s" : k === "survival" ? "survival_rate" : k))}</span><input name="${k}" type="${type}" step="any" value="${esc(v ?? "")}" ${admin ? "" : "disabled"}></label>`;
  return head(t("set_title"), t("set_sub")) +
    `<section class="card"><div class="card-head"><h2>${t("simulator")}</h2></div><div class="sim" id="sim">
      <label>${t("sim_price")}<input type="range" name="price" min="1500" max="4000" step="50" value="${F1.price_per_kg}"><output></output></label>
      <label>${t("sim_survival")}<input type="range" name="surv" min="50" max="100" step="1" value="${Math.round(F1.survival * 100)}"><output></output></label>
      <label>${t("sim_weight")}<input type="range" name="w" min="300" max="1200" step="10" value="${Math.round(F1.target_weight_kg * 1000)}"><output></output></label>
      <label>${t("sim_stock")}<input type="range" name="stock" min="300" max="2000" step="10" value="${F1.stock_per_tank}"><output></output></label>
      <div class="kpis" id="simOut"></div></div></section>
    <div class="grid g2"><section class="card"><div class="card-head"><h2>${t("forecast_settings")}</h2>${admin ? "" : `<span class="hint">${t("admin_only")}</span>`}</div>
      <form id="fcForm" class="fields">${inp("start_date", F1.start_date, "date")}${["stock_per_tank", "survival", "target_weight_kg", "cycle_months", "price_per_kg", "fcr", "feed_price_per_kg", "fingerling_price", "annual_opex"].map(k => inp(k, F1[k])).join("")}
      ${admin ? `<div class="modal-actions wide" style="grid-column:1/-1"><button class="btn btn-gold">${t("save")}</button></div>` : ""}</form></section>
      <section class="card"><div class="card-head"><h2>${t("alert_settings")}</h2></div><form id="alForm" class="fields">${Object.keys(A1).map(k => inp(k, A1[k])).join("")}
      ${admin ? `<div class="modal-actions" style="grid-column:1/-1"><button class="btn btn-gold">${t("save")}</button></div>` : ""}</form></section></div>
    <section class="card"><div class="card-head"><h2>${t("forecast_sales")}</h2></div><div class="chart-box"><canvas id="cFc"></canvas></div></section>
    <section class="card" id="auditCard"><div class="card-head"><h2>${t("audit")}</h2></div><div class="tbl-wrap" id="auditBody"><p class="empty">${t("loading")}</p></div></section>`;
};
V.settings.after = async () => {
  const sim = $("#sim"), F1 = fc();
  const upd = () => {
    const g = n => sim.querySelector(`input[name=${n}]`).value;
    const p = +g("price"), s = +g("surv") / 100, w = +g("w") / 1000, st = +g("stock");
    const outs = sim.querySelectorAll("output"); outs[0].textContent = money(p) + " FCFA"; outs[1].textContent = g("surv") + " %"; outs[2].textContent = g("w") + " g"; outs[3].textContent = fmt(st);
    const kg = st * s * w, m = kg * p;
    $("#simOut").innerHTML = kpi("kg / " + (S.lang === "fr" ? "récolte" : "harvest"), fmt(kg) + " kg") + kpi(t("sim_month"), money(m), "FCFA", "dark") + kpi(t("sim_year"), money(m * 12), "FCFA") +
      kpi(t("sim_surplus"), money(m - F1.annual_opex / 12), "FCFA");
  };
  sim.querySelectorAll("input").forEach(i => i.oninput = upd); upd();
  const save = async (key, form, numeric) => {
    const o = Object.assign({}, S.settings[key] || {});
    [...form.elements].forEach(el => { if (!el.name) return; o[el.name] = el.type === "date" ? (el.value || null) : (el.value === "" ? null : Number(el.value)); });
    const {error} = await S.db.from("settings").upsert({key, value: o, updated_at: new Date().toISOString()});
    if (error) return toast(t("error") + ": " + error.message); S.settings[key] = o; toast(t("saved")); render();
  };
  $("#fcForm").onsubmit = e => { e.preventDefault(); save("forecast", e.target); };
  $("#alForm").onsubmit = e => { e.preventDefault(); save("alerts", e.target); };
  // forecast chart: 12 months from start date
  const start = ym(F1.start_date || today()), months = Array.from({length: 12}, (_, i) => ym(addMonths(start + "-01", i)));
  const perHarvest = F1.stock_per_tank * F1.survival * F1.target_weight_kg * F1.price_per_kg;
  chart("cFc", {type: "bar", data: {labels: months.map(mLabel), datasets: [
    {label: t("forecast_sales"), data: months.map((m, i) => i >= F1.cycle_months ? perHarvest : 0), backgroundColor: "#C4A484"},
    {label: t("actual_sales"), data: months.map(m => sum(S.data.sales.filter(s => s.activity === "fish" && ym(s.date) === m), "total")), backgroundColor: "#103B28"}]},
    options: {maintainAspectRatio: false, scales: {y: {ticks: {callback: v => money(v)}}}}});
  if (!["admin", "manager"].includes(S.role)) { $("#auditCard").hidden = true; return; }
  const {data} = await S.db.from("audit_log").select("at,user_id,table_name,action,new_row,old_row").order("at", {ascending: false}).limit(100);
  const {data: mem} = await S.db.from("farm_members").select("user_id,name");
  const nm = id => (mem || []).find(m => m.user_id === id)?.name || "–";
  const act = {INSERT: S.lang === "fr" ? "Ajout" : "Added", UPDATE: S.lang === "fr" ? "Modification" : "Changed", DELETE: S.lang === "fr" ? "Suppression" : "Deleted"};
  $("#auditBody").innerHTML = `<table><thead><tr><th>${t("when")}</th><th>${t("who")}</th><th>${t("what")}</th><th></th></tr></thead><tbody>${(data || []).map(r => {
    const row = r.new_row || r.old_row || {}; const lbl = row.description || row.title || row.code || row.name || row.funder || row.product || row.equipment || row.key || "";
    return `<tr><td>${new Date(r.at).toLocaleString(S.lang === "fr" ? "fr-FR" : "en-GB")}</td><td>${esc(nm(r.user_id))}</td><td>${act[r.action] || r.action} · ${esc(t(r.table_name))}</td><td>${esc(lbl)}</td></tr>`; }).join("") || `<tr><td class="empty" colspan="4">${t("no_records")}</td></tr>`}</tbody></table>`;
};

function render() {
  S.charts.forEach(c => c.destroy()); S.charts = [];
  const v = V[S.tab]; $("#view").innerHTML = v();
  if (v.after) v.after();
}

init();
})();
