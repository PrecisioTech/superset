# Graph Report - superset  (2026-12-31)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1217 nodes · 2686 edges · 77 communities (34 shown, 43 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 205 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- dashboard/importers/v1/__init__.py
- data/api.py
- dashboards/filters.py
- expose
- permalink/api.py
- expose
- sql_lab.py
- SupersetAppInitializer
- ChartRestApi
- utils.tsx
- superset-websocket/src/index.ts
- DashboardRestApi
- chart/exceptions.py
- dashboard/exceptions.py
- UpdateDashboardCommand
- superset-embedded-sdk/src/index.ts
- dashboards/api.py
- ref_src
- charts/schemas.py
- initialization/__init__.py
- hooks.ts
- import_dashboard
- ChartDataPostProcessingOperationOptionsSchema
- DashboardFilterStateRestApi
- QueryObjectColumns
- superset_utils_core
- store.ts
- ref_superset_ui_core
- App.tsx
- RootContextProviders.tsx
- menu.tsx
- config.ts
- CRUD/types.ts
- .add_favorite
- .remove_favorite
- ChartDataQueryContextSchema
- setupApp.ts
- setupPlugins.ts
- warm_up_cache.py
- DeleteEmbeddedDashboardCommand
- ImportDashboardsCommand
- TableTab
- wsConnection
- GetFilterStateCommand
- useListViewResource
- SupersetIndexView
- logger.ts
- EmbeddedDashboardNotFoundError
- setupClient.ts
- useChartEditModal
- useSingleViewResource
- processStreamResults
- ChartDataAdhocMetricSchema
- ChartDataAggregateConfigField
- ChartDataAggregateOptionsSchema
- ChartDataQueryObjectSchema
- ChartEntityResponseSchema
- ChartPostSchema
- ChartPutSchema
- setLastFirehoseId

## God Nodes (most connected - your core abstractions)
1. `DashboardRestApi` - 71 edges
2. `ChartRestApi` - 47 edges
3. `SupersetAppInitializer` - 38 edges
4. `ChartDataRestApi` - 19 edges
5. `QueryObjectColumns` - 19 edges
6. `DashboardNotFoundError` - 18 edges
7. `ChartNotFoundError` - 18 edges
8. `DashboardFilterStateRestApi` - 16 edges
9. `ChartForbiddenError` - 16 edges
10. `UpdateDashboardCommand` - 15 edges

## Surprising Connections (you probably didn't know these)
- `ChartRestApi` --uses--> `ExportChartsCommand`  [INFERRED]
  superset/charts/api.py → superset/commands/chart/export.py
- `ExportChartsCommand` --uses--> `ChartNotFoundError`  [INFERRED]
  superset/commands/chart/export.py → superset/commands/chart/exceptions.py
- `ExportDashboardsCommand` --uses--> `DashboardNotFoundError`  [INFERRED]
  superset/commands/dashboard/export.py → superset/commands/dashboard/exceptions.py
- `DashboardRestApi` --uses--> `ExportDashboardsCommand`  [INFERRED]
  superset/dashboards/api.py → superset/commands/dashboard/export.py
- `ImportDashboardsCommand` --uses--> `ImportV1DashboardSchema`  [INFERRED]
  superset/commands/dashboard/importers/v1/__init__.py → superset/dashboards/schemas.py

## Import Cycles
- None detected.

## Communities (77 total, 43 thin omitted)

### Community 0 - "dashboard/importers/v1/__init__.py"
Cohesion: 0.05
Nodes (18): ImportV1ChartSchema, ChartImportError, ExportChartsCommand, ImportChartsCommand, filter_chart_annotations(), import_chart(), migrate_chart(), DashboardImportError (+10 more)

### Community 1 - "data/api.py"
Cohesion: 0.06
Nodes (12): ChartDataRestApi, QueryContextCacheLoader, apply_post_process(), get_column_key(), list_unique_values(), pivot_df(), pivot_table_v2(), table() (+4 more)

### Community 2 - "dashboards/filters.py"
Cohesion: 0.05
Nodes (18): ChartAllTextFilter, ChartCertifiedFilter, ChartCreatedByMeFilter, ChartFavoriteFilter, ChartFilter, ChartHasCreatedByFilter, ChartOwnedCreatedFavoredByMeFilter, ChartTagIdFilter (+10 more)

### Community 4 - "permalink/api.py"
Cohesion: 0.08
Nodes (12): DashboardNotFoundError, BaseDashboardPermalinkCommand, CreateDashboardPermalinkCommand, GetDashboardPermalinkCommand, DashboardPermalinkRestApi, DashboardPermalinkCreateFailedError, DashboardPermalinkGetFailedError, DashboardPermalinkInvalidStateError (+4 more)

### Community 6 - "sql_lab.py"
Cohesion: 0.08
Nodes (14): apply_limit_if_exists(), cancel_query(), execute_sql_statement(), execute_sql_statements(), get_query(), get_query_backoff_handler(), get_query_giveup_handler(), get_sql_results() (+6 more)

### Community 8 - "ChartRestApi"
Cohesion: 0.10
Nodes (14): ChartRestApi, DeleteChartCommand, ChartDeleteFailedError, ChartDeleteFailedReportsExistError, ChartFaveError, ChartForbiddenError, ChartInvalidError, ChartNotFoundError (+6 more)

### Community 9 - "utils.tsx"
Cohesion: 0.08
Nodes (29): Actions, breakpoints, CardContainer, CardStyles, checkUploadExtensions(), createErrorHandler(), createFetchDistinct, createFetchRelated (+21 more)

### Community 10 - "superset-websocket/src/index.ts"
Cohesion: 0.06
Nodes (18): channels, ChannelValue, ErrorLevel, EventValue, FetchRangeFromStreamParams, httpServer, JwtPayload, ListenerFunction (+10 more)

### Community 11 - "DashboardRestApi"
Cohesion: 0.14
Nodes (24): DashboardRestApi, BaseDashboardSchema, CacheScreenshotSchema, ChartFavStarResponseResult, DashboardCacheScreenshotResponseSchema, DashboardCopySchema, DashboardDatasetSchema, DashboardGetResponseSchema (+16 more)

### Community 12 - "chart/exceptions.py"
Cohesion: 0.09
Nodes (10): CreateChartCommand, ChartAccessDeniedError, ChartCreateFailedError, DashboardsForbiddenError, DashboardsNotFoundValidationError, DatabaseNotFoundValidationError, DatasourceTypeUpdateRequiredValidationError, TimeDeltaAmbiguousError (+2 more)

### Community 13 - "dashboard/exceptions.py"
Cohesion: 0.13
Nodes (13): CopyDashboardCommand, DeleteDashboardCommand, DashboardCopyError, DashboardCreateFailedError, DashboardDeleteEmbeddedFailedError, DashboardDeleteFailedError, DashboardDeleteFailedReportsExistError, DashboardFaveError (+5 more)

### Community 14 - "UpdateDashboardCommand"
Cohesion: 0.09
Nodes (5): CreateDashboardCommand, DashboardSlugExistsValidationError, UpdateDashboardCommand, deactivate_reports(), send_deactivated_email_warning()

### Community 15 - "superset-embedded-sdk/src/index.ts"
Cohesion: 0.09
Nodes (17): DASHBOARD_UI_FILTER_CONFIG_URL_PARAM_KEY, IFRAME_COMMS_MESSAGE_TYPE, DEFAULT_TOKEN_EXP_MS, getGuestTokenRefreshTiming(), MIN_REFRESH_WAIT_MS, REFRESH_TIMING_BUFFER_MS, embedDashboard(), calculateConfig() (+9 more)

### Community 18 - "ref_src"
Cohesion: 0.13
Nodes (23): AlertReportList, AllEntities, AnnotationLayerList, AnnotationList, Chart, ChartCreation, ChartList, CssTemplateList (+15 more)

### Community 19 - "charts/schemas.py"
Cohesion: 0.14
Nodes (19): AnnotationDataSchema, AnnotationLayerSchema, ChartCacheScreenshotResponseSchema, ChartCacheWarmUpRequestSchema, ChartCacheWarmUpResponseSchema, ChartCacheWarmUpResponseSingleSchema, ChartDataAsyncResponseSchema, ChartDataColumnSchema (+11 more)

### Community 21 - "hooks.ts"
Cohesion: 0.10
Nodes (11): favoriteApis, FavoriteStatusResponse, ImportResourceState, ListViewResourceState, parsedErrorMessage(), SingleViewResourceState, testDatabaseConnection(), transformDB() (+3 more)

### Community 22 - "import_dashboard"
Cohesion: 0.10
Nodes (5): decode_dashboards(), import_chart(), import_dashboard(), import_dashboards(), ImportDashboardsCommand

### Community 23 - "ChartDataPostProcessingOperationOptionsSchema"
Cohesion: 0.11
Nodes (11): ChartDataBoxplotOptionsSchema, ChartDataContributionOptionsSchema, ChartDataGeodeticParseOptionsSchema, ChartDataGeohashDecodeOptionsSchema, ChartDataGeohashEncodeOptionsSchema, ChartDataPivotOptionsSchema, ChartDataPostProcessingOperationOptionsSchema, ChartDataProphetOptionsSchema (+3 more)

### Community 24 - "DashboardFilterStateRestApi"
Cohesion: 0.14
Nodes (4): CreateFilterStateCommand, DeleteFilterStateCommand, UpdateFilterStateCommand, DashboardFilterStateRestApi

### Community 25 - "QueryObjectColumns"
Cohesion: 0.11
Nodes (19): QueryObjectColumns, ChangedBy, ChangedOn, Database, DatabaseName, EndTime, ExecutedSql, Id (+11 more)

### Community 27 - "store.ts"
Cohesion: 0.13
Nodes (7): bootstrapData, getMiddleware(), reducers, RootState, setupStore(), USER_LOADED, UserLoadedAction

### Community 30 - "ref_superset_ui_core"
Cohesion: 0.21
Nodes (4): registerColorSchemes(), setupColors(), setupErrorMessages(), setupErrorMessagesExtra()

### Community 31 - "App.tsx"
Cohesion: 0.26
Nodes (6): App(), bootstrapData, boundActions, LocationPathnameLogger(), RootContextProviders(), ScrollToTop()

### Community 32 - "RootContextProviders.tsx"
Cohesion: 0.18
Nodes (3): { common }, extensionsRegistry, store

### Community 33 - "menu.tsx"
Cohesion: 0.18
Nodes (4): bootstrapData, emotionCache, menu, store

### Community 34 - "config.ts"
Cohesion: 0.29
Nodes (9): applyEnvOverrides(), buildConfig(), configFromFile(), ConfigType, defaultConfig(), isPresent(), RedisConfig, toBoolean() (+1 more)

### Community 35 - "CRUD/types.ts"
Cohesion: 0.20
Nodes (9): Dashboard, DashboardTableProps, DatabaseObject, FavoriteStatus, Filter, ImportResourceName, QueryObject, SavedQueryObject (+1 more)

### Community 40 - "setupApp.ts"
Cohesion: 0.38
Nodes (4): setupApp(), showApiMessage(), toggleCheckbox(), Window

### Community 45 - "TableTab"
Cohesion: 0.29
Nodes (7): TableTab, Created, Edited, Favorite, Mine, Other, Viewed

### Community 46 - "wsConnection"
Cohesion: 0.29
Nodes (7): fetchRangeFromStream(), getLastId(), httpUpgrade(), incrementId(), readChannelId(), trackClient(), wsConnection()

### Community 48 - "useListViewResource"
Cohesion: 0.47
Nodes (3): useListViewResource(), toggleBulkSelect(), updateState()

### Community 52 - "setupClient.ts"
Cohesion: 0.67
Nodes (3): bootstrapData, getDefaultConfiguration(), setupClient()

### Community 54 - "useSingleViewResource"
Cohesion: 0.83
Nodes (3): useSingleViewResource(), clearError(), updateState()

### Community 55 - "processStreamResults"
Cohesion: 0.67
Nodes (3): cleanChannel(), processStreamResults(), sendToChannel()

## Knowledge Gaps
- **24 isolated node(s):** `ChangedBy`, `ChangedOn`, `Database`, `DatabaseName`, `EndTime` (+19 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 459 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DashboardRestApi` connect `DashboardRestApi` to `dashboard/importers/v1/__init__.py`, `dashboards/filters.py`, `permalink/api.py`, `expose`, `SupersetAppInitializer`, `dashboard/exceptions.py`, `UpdateDashboardCommand`, `dashboards/api.py`, `initialization/__init__.py`, `superset_utils_core`, `.cache_dashboard_screenshot`, `.add_favorite`, `.remove_favorite`, `DeleteEmbeddedDashboardCommand`, `ImportDashboardsCommand`, `ChartEntityResponseSchema`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Are the 44 inferred relationships involving `DashboardRestApi` (e.g. with `ChartEntityResponseSchema` and `CopyDashboardCommand`) actually correct?**
  _`DashboardRestApi` has 44 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ChangedBy`, `ChangedOn`, `Database` to the rest of the system?**
  _24 weakly-connected nodes found - possible missing edges._
- **Should `dashboard/importers/v1/__init__.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05060882800608828 - nodes in this community are weakly interconnected._
- **Why does `SupersetAppInitializer` connect `SupersetAppInitializer` to `data/api.py`, `permalink/api.py`, `ChartRestApi`, `DashboardRestApi`, `initialization/__init__.py`, `DashboardFilterStateRestApi`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Are the 28 inferred relationships involving `ChartRestApi` (e.g. with `ChartAllTextFilter` and `ChartCertifiedFilter`) actually correct?**
  _`ChartRestApi` has 28 INFERRED edges - model-reasoned connections that need verification._
- **Should `data/api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06010230179028133 - nodes in this community are weakly interconnected._
