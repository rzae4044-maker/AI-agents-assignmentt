# How a question travels

```mermaid
sequenceDiagram
    participant Phone as Phone
    participant Site as Site (agent-card-rzae)
    participant Worker as Worker (chef-kitchen)

    Phone->>Site: Open the page
    Site-->>Phone: HTML, CSS and JavaScript
    Note over Phone: Tap "Does it contain nuts?"
    Phone->>Worker: fetch ?dish=1 (sent by the site's page)
    Worker-->>Phone: JSON: dish, nuts, answer
    Note over Phone: The page shows the answer next to the dish
```
