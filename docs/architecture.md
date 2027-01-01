# How Superset renders a dashboard

A dashboard arranges saved charts and filters. Each chart binds a visualization to a dataset and a set of query options. Superset stores those definitions in a metadata database. An analytics database holds the rows that answer the question. One database server can serve both roles in a development environment.

## A chart request

```mermaid
sequenceDiagram
    participant UI as Dashboard in React
    participant API as ChartDataRestApi
    participant CMD as ChartDataCommand
    participant Cache as Result cache
    participant DB as Analytics database
    UI->>API: POST /api/v1/chart/data with query context
    API->>CMD: Validate access and run query context
    opt Caching enabled
        CMD->>Cache: Look up matching result
        Cache-->>CMD: Cached result or miss
    end
    opt Fresh data needed
        CMD->>DB: Execute query through database driver
        DB-->>CMD: Result rows
    end
    CMD-->>API: Results and metadata
    API-->>UI: Chart data
    UI->>UI: Transform results and render plugin
```

The [chart API](../superset/charts/data/api.py) accepts a query context and chooses how to return the result. The [command](../superset/commands/chart/data/get_data_command.py) delegates to the [query context](../superset/common/query_context.py). The [visualization preset](../superset-frontend/src/visualizations/presets/MainPreset.js) registers chart types. For a concrete example, [trace the Total Revenue chart](hello-world.md).

## Background work and embedding

```mermaid
flowchart LR
    Host[Host application] --> SDK[Embedded SDK]
    SDK --> UI[Dashboard iframe]
    UI --> API[Flask API]
    API --> Meta[(Metadata database)]
    API --> Queue[Celery broker]
    Queue --> Worker[Worker]
    Worker --> SQL[(Analytics database)]
    Worker --> Cache[(Results cache)]
    Worker --> Events[(Redis Streams)]
    Events --> WS[WebSocket service]
    WS -->|Job event| UI
    UI -->|Fetch result| API
    API --> Cache
```

This diagram combines two optional paths. A standalone browser can open a dashboard directly. For embedding, the host backend supplies a guest token through a callback. The [SDK](../superset-embedded-sdk/src/index.ts) mounts the frame and sends the token over a message channel.

With global asynchronous queries enabled, a worker can execute a query separately from the HTTP request. The [async manager](../superset/async_events/async_query_manager.py) handles query events. With WebSocket transport configured, the [relay](../superset-websocket/src/index.ts) reads Redis Streams and sends notifications to the corresponding browser channel. The client requests the result from the API. A job event alone cannot render a chart.

## Where to make a change

| Goal | Start here | Check alongside it |
| --- | --- | --- |
| Add a database capability | [Engine specifications](../superset/db_engine_specs) | Driver support and [engine tests](../tests/unit_tests/db_engine_specs) |
| Change a chart type | [Chart plugins](../superset-frontend/plugins) | Registration in the main preset and the chart's saved visualization key |
| Adjust the SQL editor | [SQL Lab](../superset-frontend/src/SqlLab) | Query actions, reducers and the result view |
| Change a background job | [Tasks](../superset/tasks) | Broker configuration and the worker image |
| Change local startup | [Compose](../docker-compose-non-dev.yml) | [Initialization](../docker/docker-init.sh) and [configuration](../superset/config.py) |

The non-development Compose file builds this checkout, uses PostgreSQL and Redis, and defines separate initialization, web, worker and scheduler services. The optional WebSocket relay has its [own setup](../superset-websocket/README.md). Supply environment-specific settings via a deployment-owned `superset_config.py`. Web and worker processes need compatible configuration and drivers. Use the version in [the frontend Node version file](../superset-frontend/.nvmrc) when building browser assets.

[Repository home](../README.md) · [Engineering reviews](report-cards/README.md)

## Code map

The [Graphify report](../graphify-out/GRAPH_REPORT.md) covers application startup, chart and dashboard commands, SQL Lab, frontend setup and views, the embedded SDK and WebSocket server. This entry-point map excludes the rest of the source tree and test fixtures.
