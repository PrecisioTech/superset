# Follow Total Revenue to its source

## Get the source — INFERRED

With Git and access to the public repository, run the following commands in a new working directory.

```sh
git clone https://github.com/PrecisioTech/superset.git
cd superset
```

Expect a local checkout of `superset`. Run the remaining steps from that directory.

Use the checked-in Sales Dashboard to answer a question a reviewer can verify before starting Superset. What does **Total Revenue** measure? This exercise reads three YAML files as text. It needs no network, running database or Python packages.

## 1. Check the working directory · VERIFIED

Use a POSIX shell and Python 3.9 or newer at the root of this checkout. Keep the quotation marks around paths containing spaces.

```sh
python3 -c "from pathlib import Path; assert Path('superset/examples/configs/dashboards/Sales_Dashboard.yaml').is_file(); print('Sales Dashboard found')"
```

Expected output is `Sales Dashboard found`. If the check fails, change to the directory containing `pyproject.toml` and `superset-frontend`.

## 2. Resolve the chart and read the metric · VERIFIED

```sh
python3 - <<'PY'
from pathlib import Path
import re

base = Path("superset/examples/configs")
dashboard = (base / "dashboards/Sales_Dashboard.yaml").read_text(encoding="utf-8")
chart = (base / "charts/Vehicle Sales/Total_Revenue.yaml").read_text(encoding="utf-8")
dataset = (base / "datasets/examples/cleaned_sales_data.yaml").read_text(encoding="utf-8")

def field(text, key):
    match = re.search(r"^ *" + re.escape(key) + r": +(.+)$", text, re.M)
    if not match:
        raise ValueError("Missing field " + key)
    return match[1].strip()

assert field(chart, "uuid") in dashboard
assert field(chart, "dataset_uuid") == field(dataset, "uuid")
print(field(dashboard, "dashboard_title"), "->", field(chart, "slice_name"))
print(field(dataset, "table_name"), "->", field(chart, "viz_type"))
print(f'{field(chart, "aggregate")}({field(chart, "column_name")})')
PY
```

Expected output at the reviewed revision

```text
Sales Dashboard -> Total Revenue
cleaned_sales_data -> big_number_total
SUM(sales)
```

The identifiers connect this chart to the dashboard and the dataset. The chart displays one total over the rows that pass its filters. The example checks a saved definition. Calculating a revenue figure requires data and a running query engine. The field reader is specific to these files and their current layout.

## 3. Optional browser check · INFERRED

On an isolated development instance with these examples already loaded, open **Dashboards** → **Sales Dashboard**, then open **Total Revenue** in Explore. Expect a big number chart with a sum over `sales`. Visible rows and available menus depend on permissions and filters. See the [Compose guide](docs/installation/docker-compose.mdx) and [installation notes](../INSTALL.md) for a separate local setup.

[How the chart request runs](architecture.md) · [Repository home](../README.md)
